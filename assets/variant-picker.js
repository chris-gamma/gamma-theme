import { Component } from '@theme/component';
import { morph, MORPH_OPTIONS } from '@theme/morph';
import { OverflowList } from '@theme/overflow-list';
import { yieldToMainThread, getViewParameterValue, ResizeNotifier } from '@theme/utilities';
import { ProductSelectEvent } from '@shopify/events';

/**
 * @typedef {object} VariantPickerRefs
 * @property {HTMLFieldSetElement[]} fieldsets - The fieldset elements.
 * @property {HTMLElement} [overflowList] - The overflow list element.
 */

// Gamma: the last selection the server confirmed, kept to restore the picker when a later one fails.
/**
 * @typedef {Object} ConfirmedSelection
 * @property {Document} html
 * @property {HTMLElement} picker
 * @property {any} resource
 * @property {any} variant
 * @property {string} productId
 * @property {string} sourceId
 */

/**
 * A custom element that manages a variant picker.
 *
 * @template {import('@theme/component').Refs} [TRefs=VariantPickerRefs]
 * @extends Component<TRefs>
 */
export default class VariantPicker extends Component {
  /** @type {string | undefined} */
  #pendingRequestUrl;

  /** @type {AbortController | undefined} */
  #abortController;

  /** @type {number[][]} */
  #checkedIndices = [];

  /** @type {HTMLInputElement[][]} */
  #radios = [];

  // Gamma: selection recovery state.
  #selectionGeneration = 0;
  #selectionPending = false;
  #restoreOnReconnect = false;
  /** @type {ConfirmedSelection | undefined} */
  #confirmedSelection;

  #resizeObserver = new ResizeNotifier(() => this.updateVariantPickerCss());

  connectedCallback() {
    super.connectedCallback();
    // Gamma: start the option state afresh when the picker reconnects.
    this.#radios = [];
    this.#checkedIndices = [];
    const fieldsets = /** @type {HTMLFieldSetElement[]} */ (this.refs.fieldsets || []);

    fieldsets.forEach((fieldset) => {
      const radios = Array.from(fieldset?.querySelectorAll('input') ?? []);
      this.#radios.push(radios);

      const initialCheckedIndex = radios.findIndex((radio) => radio.dataset.currentChecked === 'true');
      if (initialCheckedIndex !== -1) {
        this.#checkedIndices.push([initialCheckedIndex]);
      }
    });

    // Gamma: a stored handler, so disconnectedCallback can remove it.
    this.addEventListener('change', this.#handleChange);
    this.#resizeObserver.observe(this);
    // Gamma: restore a selection interrupted by a disconnect, and record the rendered one to recover to.
    if (this.#restoreOnReconnect && this.#confirmedSelection?.resource) {
      this.#restoreConfirmedPicker(this.#confirmedSelection);
    }
    this.#restoreOnReconnect = false;
    if (this.#supportsRecovery && !this.#confirmedSelection) {
      const html = document.implementation.createHTMLDocument();
      const owner = this.closest('dialog, .shopify-section') ?? this.closest('product-component');
      if (owner) {
        html.body.append(owner.cloneNode(true));
        this.#confirmedSelection = this.#readSelection(html);
      }
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    // Gamma: stop listening and cancel a pending selection, restoring it if the picker reconnects.
    this.removeEventListener('change', this.#handleChange);
    this.#selectionGeneration++;
    this.#restoreOnReconnect = this.#selectionPending;
    this.#selectionPending = false;
    this.#abortController?.abort();
    this.#resizeObserver.disconnect();
  }

  // Gamma: product pages and Quick Add recover from a failed selection; product cards keep Horizon's behaviour.
  /** @param {Event} event */
  #handleChange = (event) => this.variantChanged(event);

  get #supportsRecovery() {
    return !this.closest('product-card') && Boolean(this.closest('product-component'));
  }

  /**
   * Handles the variant change event.
   * @param {Event} event - The variant change event.
   */
  variantChanged(event) {
    if (!(event.target instanceof HTMLElement)) return;

    const selectedOption =
      event.target instanceof HTMLSelectElement ? event.target.options[event.target.selectedIndex] : event.target;

    if (!selectedOption) return;

    this.updateSelectedOption(event.target);

    const isOnProductPage =
      this.dataset.templateProductMatch === 'true' &&
      !event.target.closest('product-card') &&
      !event.target.closest('quick-add-dialog');

    // Morph the entire main content for combined listings child products, because changing the product
    // might also change other sections depending on recommendations, metafields, etc.
    const currentUrl = this.dataset.productUrl?.split('?')[0];
    const newUrl = selectedOption.dataset.connectedProductUrl;
    const loadsNewProduct = isOnProductPage && !!newUrl && newUrl !== currentUrl;
    const isOnFeaturedProductSection = Boolean(this.closest('featured-product-information'));

    const morphElementSelector = loadsNewProduct
      ? 'main'
      : isOnFeaturedProductSection
      ? 'featured-product-information'
      : undefined;

    const { optionValueId = '', variantId = '', connectedProductUrl = '' } = selectedOption.dataset;
    const url = new URL(window.location.href);

    if (isOnProductPage) {
      if (variantId) {
        url.searchParams.set('variant', variantId);
      } else {
        url.searchParams.delete('variant');
      }
    }

    // Change the path if the option is connected to another product via combined listing.
    if (loadsNewProduct) {
      url.pathname = newUrl;
    }

    // Gamma: fetch once the URL is built, so a recoverable selection updates it only after the server confirms.
    this.fetchUpdatedSection(this.buildRequestUrl(selectedOption), {
      morphElementSelector,
      detail: { optionValueId, variantId, connectedProductUrl },
      selectionUrl: isOnProductPage ? url.toString() : undefined,
    });

    if (!this.#supportsRecovery && url.href !== window.location.href) {
      yieldToMainThread().then(() => {
        history.replaceState({}, '', url.toString());
      });
    }
  }

  /**
   * @typedef {object} FieldsetMeasurements
   * @property {HTMLFieldSetElement} fieldset
   * @property {number | undefined} currentIndex
   * @property {number | undefined} previousIndex
   * @property {number | undefined} currentWidth
   * @property {number | undefined} previousWidth
   */

  /**
   * Gets measurements for a single fieldset (read phase).
   * @param {number} fieldsetIndex
   * @returns {FieldsetMeasurements | null}
   */
  #getFieldsetMeasurements(fieldsetIndex) {
    const fieldsets = /** @type {HTMLFieldSetElement[]} */ (this.refs.fieldsets || []);
    const fieldset = fieldsets[fieldsetIndex];
    const checkedIndices = this.#checkedIndices[fieldsetIndex];
    const radios = this.#radios[fieldsetIndex];

    if (!radios || !checkedIndices || !fieldset) return null;

    const [currentIndex, previousIndex] = checkedIndices;

    return {
      fieldset,
      currentIndex,
      previousIndex,
      currentWidth: currentIndex !== undefined ? radios[currentIndex]?.parentElement?.offsetWidth : undefined,
      previousWidth: previousIndex !== undefined ? radios[previousIndex]?.parentElement?.offsetWidth : undefined,
    };
  }

  /**
   * Applies measurements to a fieldset (write phase).
   * @param {FieldsetMeasurements} measurements
   */
  #applyFieldsetMeasurements({ fieldset, currentWidth, previousWidth, currentIndex, previousIndex }) {
    if (currentWidth) {
      fieldset.style.setProperty('--pill-width-current', `${currentWidth}px`);
    } else if (currentIndex !== undefined) {
      fieldset.style.removeProperty('--pill-width-current');
    }

    if (previousWidth) {
      fieldset.style.setProperty('--pill-width-previous', `${previousWidth}px`);
    } else if (previousIndex !== undefined) {
      fieldset.style.removeProperty('--pill-width-previous');
    }
  }

  /**
   * Updates the fieldset CSS.
   * @param {number} fieldsetIndex - The fieldset index.
   */
  updateFieldsetCss(fieldsetIndex) {
    if (Number.isNaN(fieldsetIndex)) return;

    const measurements = this.#getFieldsetMeasurements(fieldsetIndex);
    if (measurements) {
      this.#applyFieldsetMeasurements(measurements);
    }
  }

  /**
   * Updates the selected option.
   * @param {string | Element} target - The target element.
   */
  updateSelectedOption(target) {
    if (typeof target === 'string') {
      const targetElement = this.querySelector(`[data-option-value-id="${target}"]`);

      if (!targetElement) throw new Error('Target element not found');

      target = targetElement;
    }

    if (target instanceof HTMLInputElement) {
      const fieldsetIndex = Number.parseInt(target.dataset.fieldsetIndex || '');
      const inputIndex = Number.parseInt(target.dataset.inputIndex || '');

      if (!Number.isNaN(fieldsetIndex) && !Number.isNaN(inputIndex)) {
        const fieldsets = /** @type {HTMLFieldSetElement[]} */ (this.refs.fieldsets || []);
        const fieldset = fieldsets[fieldsetIndex];
        const checkedIndices = this.#checkedIndices[fieldsetIndex];
        const radios = this.#radios[fieldsetIndex];

        if (radios && checkedIndices && fieldset) {
          // Clear previous checked states
          const [currentIndex, previousIndex] = checkedIndices;

          if (currentIndex !== undefined && radios[currentIndex]) {
            radios[currentIndex].dataset.previousChecked = 'false';
          }
          if (previousIndex !== undefined && radios[previousIndex]) {
            radios[previousIndex].dataset.previousChecked = 'false';
          }

          // Update checked indices array - keep only the last 2 selections
          checkedIndices.unshift(inputIndex);
          checkedIndices.length = Math.min(checkedIndices.length, 2);

          // Update the new states
          const newCurrentIndex = checkedIndices[0]; // This is always inputIndex
          const newPreviousIndex = checkedIndices[1]; // This might be undefined

          // newCurrentIndex is guaranteed to exist since we just added it
          if (newCurrentIndex !== undefined && radios[newCurrentIndex]) {
            radios[newCurrentIndex].dataset.currentChecked = 'true';
          }

          if (newPreviousIndex !== undefined && radios[newPreviousIndex]) {
            radios[newPreviousIndex].dataset.previousChecked = 'true';
            radios[newPreviousIndex].dataset.currentChecked = 'false';
          }

          this.updateFieldsetCss(fieldsetIndex);
        }
      }
      target.checked = true;
    }

    if (target instanceof HTMLSelectElement) {
      const newValue = target.value;
      const newSelectedOption = Array.from(target.options).find((option) => option.value === newValue);

      if (!newSelectedOption) throw new Error('Option not found');

      for (const option of target.options) {
        option.removeAttribute('selected');
      }

      newSelectedOption.setAttribute('selected', 'selected');
    }
  }

  /**
   * Builds the request URL.
   * @param {HTMLElement} selectedOption - The selected option.
   * @param {string | null} [source] - The source.
   * @param {string[]} [sourceSelectedOptionsValues] - The source selected options values.
   * @returns {string} The request URL.
   */
  buildRequestUrl(selectedOption, source = null, sourceSelectedOptionsValues = []) {
    // this productUrl and pendingRequestUrl will be useful for the support of combined listing. It is used when a user changes variant quickly and those products are using separate URLs (combined listing).
    // We create a new URL and abort the previous fetch request if it's still pending.
    let productUrl = selectedOption.dataset.connectedProductUrl || this.#pendingRequestUrl || this.dataset.productUrl;
    this.#pendingRequestUrl = productUrl;
    const params = [];
    const viewParamValue = getViewParameterValue();

    // preserve view parameter, if it exists, for alternative product view testing
    if (viewParamValue) params.push(`view=${viewParamValue}`);

    if (this.selectedOptionsValues.length && !source) {
      params.push(`option_values=${this.selectedOptionsValues.join(',')}`);
    } else if (source === 'product-card') {
      if (this.selectedOptionsValues.length) {
        params.push(`option_values=${sourceSelectedOptionsValues.join(',')}`);
      } else {
        params.push(`option_values=${selectedOption.dataset.optionValueId}`);
      }
    }

    // If variant-picker is a child of some specific sections, we need to append section_id=xxxx to the URL
    const SECTION_ID_MAP = {
      'quick-add-component': 'section-rendering-product-card',
      'swatches-variant-picker-component': 'section-rendering-product-card',
      'featured-product-information': this.closest('featured-product-information')?.id,
      // The quick add modal, when quick add filled it from its own section instead of the product page
      '[data-quick-add-section-id]':
        this.closest('[data-quick-add-section-id]')?.getAttribute('data-quick-add-section-id'),
    };

    const closestSectionId = /** @type {keyof typeof SECTION_ID_MAP} | undefined */ (
      Object.keys(SECTION_ID_MAP).find((sectionId) => this.closest(sectionId))
    );

    if (closestSectionId) {
      if (productUrl?.includes('?')) {
        productUrl = productUrl.split('?')[0];
      }
      return `${productUrl}?section_id=${SECTION_ID_MAP[closestSectionId]}&${params.join('&')}`;
    }

    return `${productUrl}?${params.join('&')}`;
  }

  /**
   * Fetches the updated section.
   * @param {string} requestUrl - The request URL.
   * @param {object} [options] - Request options.
   * @param {string} [options.morphElementSelector] - The selector of the element to be morphed. By default, only the variant picker is morphed.
   * @param {string} [options.selectionUrl] - Product-page URL to commit after a confirmed selection.
   * @param {{ optionValueId?: string, variantId?: string, connectedProductUrl?: string }} [options.detail] - Synchronous product select event detail.
   */
  fetchUpdatedSection(requestUrl, { morphElementSelector, detail = {}, selectionUrl } = {}) {
    // Gamma: recoverable pickers use the selection recovery below; #fetchNativeSection is Horizon's original body.
    if (this.#supportsRecovery) {
      this.#fetchRecoverableSelection(requestUrl, { morphElementSelector, detail, selectionUrl });
      return;
    }
    this.#fetchNativeSection(requestUrl, { morphElementSelector, detail });
  }

  // Gamma: selection recovery, through #syncRadioState. A failed or mismatched response restores the last
  // confirmed selection and shows a status message from the picker snippet.
  /** @param {Document} html @param {boolean} [allowNewTemplate] @returns {ConfirmedSelection | undefined} */
  #readSelection(html, allowNewTemplate = false) {
    const pickers = Array.from(html.querySelectorAll('variant-picker'));
    const picker = pickers.find((node) => node instanceof HTMLElement &&
      node.dataset.blockId === this.dataset.blockId && node.dataset.sectionId === this.dataset.sectionId) ??
      (allowNewTemplate ? html.querySelector('main variant-picker') : undefined);
    if (!(picker instanceof HTMLElement)) return;
    const script = picker.querySelector('script[type="application/json"]');
    if (!script?.textContent?.trim()) return;
    const resource = JSON.parse(script.textContent);
    if (resource !== null && (typeof resource !== 'object' || !resource.id)) return;
    const payload = picker.closest('[view-event-payload]')?.getAttribute('view-event-payload');
    return {
      html,
      picker,
      resource,
      variant: payload ? JSON.parse(payload)?.product?.selectedVariant ?? null : null,
      productId: picker.dataset.productId ?? '',
      sourceId: picker.querySelector('input:checked, option[selected]')?.getAttribute('data-option-value-id') ?? '',
    };
  }

  /**
   * @param {string} requestUrl
   * @param {{morphElementSelector?: string, detail: {optionValueId?: string, variantId?: string, connectedProductUrl?: string}, selectionUrl?: string}} options
   */
  #fetchRecoverableSelection(requestUrl, { morphElementSelector, detail, selectionUrl }) {
    this.#abortController?.abort();
    const controller = this.#abortController = new AbortController();
    const generation = ++this.#selectionGeneration;
    const deferred = ProductSelectEvent.createPromise();
    this.#selectionPending = true;
    const originalProductId = this.dataset.productId ?? '';
    const focused = document.activeElement;
    const focusOption = focused instanceof HTMLElement ? focused.dataset.optionValueId : undefined;
    const snapshot = this.#confirmedSelection;
    const isCurrent = () => generation === this.#selectionGeneration && this.isConnected;
    const abort = () => new DOMException('Selection superseded', 'AbortError');
    this.dispatchEvent(new ProductSelectEvent({
      product: { id: originalProductId, title: this.dataset.productTitle ?? '', handle: this.dataset.productHandle ?? '' },
      selectedOptions: this.getAllSelectedOptions(), detail, promise: deferred.promise,
    }));
    // Keep a rejection handler even when no native consumer is mounted.
    deferred.promise.catch(() => {});
    fetch(requestUrl, { signal: controller.signal }).then(async (response) => {
      if (!response.ok) throw new Error(`Product selection failed: HTTP ${response.status}`);
      const html = new DOMParser().parseFromString(await response.text(), 'text/html');
      if (!isCurrent()) throw abort();
      const selection = this.#readSelection(html, Boolean(detail.connectedProductUrl && morphElementSelector === 'main'));
      if (!selection || !selection.productId) throw new Error('Invalid product selection response');
      const requestedOptions = new URL(requestUrl, location.origin).searchParams.get('option_values')?.split(',') ?? [];
      const returnedOptions = Array.from(selection.picker.querySelectorAll('input:checked, option[selected]'))
        .map((node) => node.getAttribute('data-option-value-id'));
      if (requestedOptions.some((value) => !returnedOptions.includes(value))) {
        throw new Error('Product selection response has the wrong options');
      }
      if (detail.connectedProductUrl) {
        const expected = new URL(detail.connectedProductUrl, location.origin).pathname;
        if (new URL(selection.picker.dataset.productUrl ?? '', location.origin).pathname !== expected) {
          throw new Error('Product selection response has the wrong product');
        }
      } else if (selection.productId !== originalProductId) {
        throw new Error('Product selection response has the wrong owner');
      }
      if (morphElementSelector && !html.querySelector(morphElementSelector)) {
        throw new Error('Product selection response is missing its update target');
      }
      const consumerHtml = document.implementation.createHTMLDocument();
      const sourceOwner = selection.picker.closest('.shopify-section') ?? selection.picker.closest('product-component');
      if (!sourceOwner) throw new Error('Product selection response has no owner');
      consumerHtml.body.append(sourceOwner.cloneNode(true));
      const savedHtml = /** @type {Document} */ (consumerHtml.cloneNode(true));
      const confirmed = { ...selection, html: savedHtml, picker: /** @type {HTMLElement} */ (selection.picker.cloneNode(true)) };
      html.querySelector('overflow-list[defer]')?.removeAttribute('defer');
      this.#pendingRequestUrl = undefined;
      const newProduct = selection.productId !== originalProductId
        ? { id: selection.productId, url: selection.picker.dataset.productUrl ?? '' } : undefined;
      this.#selectionPending = false;
      if (morphElementSelector === 'main') this.updateMain(html);
      else if (morphElementSelector) this.updateElement(consumerHtml, morphElementSelector);
      else this.updateVariantPicker(consumerHtml);
      this.#confirmedSelection = confirmed;
      // These indices point into the live picker and must follow its morphed controls.
      this.#syncRadioState();
      if (selectionUrl) history.replaceState(history.state, '', selectionUrl);
      deferred.resolve({ variant: selection.variant, detail: {
        html: consumerHtml, productId: selection.productId, newProduct, sourceId: selection.sourceId, resource: selection.resource,
      } });
    }).catch((error) => {
      if (!isCurrent() || controller.signal.aborted || error?.name === 'AbortError') {
        deferred.reject(abort());
        return;
      }
      this.#pendingRequestUrl = undefined;
      this.#selectionPending = false;
      if (!snapshot?.resource) {
        const failure = new Error('Product selection could not be restored');
        failure.name = 'ProductSelectionError';
        this.#showSelectionFailure(false);
        deferred.reject(failure);
        return;
      }
      const html = /** @type {Document} */ (snapshot.html.cloneNode(true));
      try {
        this.#restoreConfirmedPicker(snapshot);
      } catch {
        const failure = new Error('Product selection could not be restored');
        failure.name = 'ProductSelectionError';
        this.#showSelectionFailure(false);
        deferred.reject(failure);
        return;
      }
      this.#showSelectionFailure(true);
      if (focused instanceof Element && !focused.isConnected && focusOption) {
        /** @type {HTMLElement | null} */ (this.querySelector(`[data-option-value-id="${CSS.escape(focusOption)}"]`))?.focus({ preventScroll: true });
      }
      deferred.resolve({ variant: snapshot.variant, detail: {
        html, productId: snapshot.productId, sourceId: snapshot.sourceId,
        resource: snapshot.resource, selectionRestored: true,
      } });
    });
  }

  /** @param {ConfirmedSelection} snapshot */
  #restoreConfirmedPicker(snapshot) {
    this.updateVariantPicker(/** @type {Document} */ (snapshot.html.cloneNode(true)));
    this.#pendingRequestUrl = undefined;
    // Native morphing preserves optimistic markers; recovery must restore them too.
    for (const control of this.querySelectorAll('input[data-current-checked]')) {
      if (!(control instanceof HTMLInputElement)) continue;
      const previous = snapshot.picker.querySelector(`input[data-option-value-id="${CSS.escape(control.dataset.optionValueId ?? '')}"]`);
      control.checked = previous instanceof HTMLInputElement && previous.checked;
      control.dataset.currentChecked = String(control.checked);
      control.dataset.previousChecked = 'false';
    }
    this.#syncRadioState();
  }

  /** @param {boolean} restored */
  #showSelectionFailure(restored) {
    // Gamma: the information rows may sit below the product grid, in the product component's own section.
    const component = this.closest('product-component');
    if ((component?.closest('.shopify-section') ?? component)?.querySelector('product-information-accordion')) return;
    const status = this.querySelector('[data-selection-status]');
    if (status instanceof HTMLElement) {
      status.textContent = restored ? this.dataset.selectionRestored ?? '' : this.dataset.selectionError ?? '';
      status.hidden = false;
    }
    const recovery = this.querySelector('[data-selection-recovery]');
    if (recovery instanceof HTMLElement) recovery.hidden = restored;
  }

  #syncRadioState() {
    this.#radios = Array.from(this.querySelectorAll('fieldset')).map((fieldset) => Array.from(fieldset.querySelectorAll('input')));
    this.#checkedIndices = this.#radios.map((radios) => {
      const checked = radios.findIndex((radio) => radio.checked);
      return checked < 0 ? [] : [checked];
    });
    this.updateVariantPickerCss();
  }

  /**
   * @param {string} requestUrl
   * @param {{morphElementSelector?: string, detail?: {optionValueId?: string, variantId?: string, connectedProductUrl?: string}}} options
   */
  #fetchNativeSection(requestUrl, { morphElementSelector, detail = {} } = {}) {
    const { optionValueId = '', variantId, connectedProductUrl = '' } = detail;
    // We use this to abort the previous fetch request if it's still pending.
    this.#abortController?.abort();
    this.#abortController = new AbortController();

    const deferredEventPromise = ProductSelectEvent.createPromise();
    const selectedOptions = this.getAllSelectedOptions();

    this.dispatchEvent(
      new ProductSelectEvent({
        product: {
          id: this.dataset.productId ?? '',
          title: this.dataset.productTitle ?? '',
          handle: this.dataset.productHandle ?? '',
        },
        selectedOptions,
        detail: {
          optionValueId,
          variantId,
          connectedProductUrl,
        },
        promise: deferredEventPromise.promise,
      })
    );

    fetch(requestUrl, { signal: this.#abortController.signal })
      .then((response) => response.text())
      .then((responseText) => {
        this.#pendingRequestUrl = undefined;
        const html = new DOMParser().parseFromString(responseText, 'text/html');
        // Defer is only useful for the initial rendering of the page. Remove it here.
        html.querySelector('overflow-list[defer]')?.removeAttribute('defer');

        const variantPickerJsonScript = html.querySelector(`variant-picker script[type="application/json"]`);
        const textContent = variantPickerJsonScript?.textContent;

        if (!textContent) {
          deferredEventPromise.resolve({
            variant: null,
            detail: {
              html,
              productId: this.dataset.productId ?? '',
              sourceId: this.selectedOptionId,
              resource: null,
            },
          });
          return;
        }

        let newProduct;

        if (morphElementSelector === 'main') {
          this.updateMain(html);
        } else if (morphElementSelector) {
          this.updateElement(html, morphElementSelector);
        } else {
          const { overflowList } = this.refs;
          const wasSwatchesExpanded =
            overflowList instanceof OverflowList && overflowList.getAttribute('disabled') === 'true';

          newProduct = this.updateVariantPicker(html);

          if (wasSwatchesExpanded) {
            const overflowListAfterMorph = overflowList;
            if (overflowListAfterMorph instanceof OverflowList) {
              overflowListAfterMorph.showAll();
            }
          }
        }

        // Resolve the ProductSelectEvent promise with all data needed by listeners
        if (this.selectedOptionId) {
          const variantData = JSON.parse(textContent);

          if (variantData && typeof variantData === 'object') {
            const productViewAttr = variantPickerJsonScript
              ?.closest('[view-event-payload]')
              ?.getAttribute('view-event-payload')
              ?.trim();

            deferredEventPromise.resolve({
              variant: (productViewAttr && JSON.parse(productViewAttr))?.product?.selectedVariant ?? null,
              detail: {
                html,
                productId: this.dataset.productId ?? '',
                newProduct,
                sourceId: this.selectedOptionId,
                resource: variantData,
              },
            });

            return;
          }
        }

        // Variant data is null/invalid (e.g. unavailable variant combination) —
        // still include detail with html so listeners can update UI (disable buttons, morph text)
        deferredEventPromise.resolve({
          variant: null,
          detail: {
            html,
            productId: this.dataset.productId ?? '',
            newProduct,
            sourceId: this.selectedOptionId,
            resource: null,
          },
        });
      })
      .catch((error) => {
        deferredEventPromise.reject(error);
        if (error.name === 'AbortError') {
          console.warn('Fetch aborted by user');
        } else {
          console.error(error);
        }
      });
  }

  /**
   * @typedef {Object} NewProduct
   * @property {string} id
   * @property {string} url
   */

  /**
   * Re-renders the variant picker.
   * @param {Document | Element} newHtml - The new HTML.
   * @returns {NewProduct | undefined} Information about the new product if it has changed, otherwise undefined.
   */
  updateVariantPicker(newHtml) {
    /** @type {NewProduct | undefined} */
    let newProduct;

    const newVariantPickerSource = newHtml.querySelector(this.tagName.toLowerCase());

    if (!newVariantPickerSource) {
      throw new Error('No new variant picker source found');
    }

    // For combined listings, the product might have changed, so update the related data attribute.
    if (newVariantPickerSource instanceof HTMLElement) {
      const newProductId = newVariantPickerSource.dataset.productId;
      const newProductUrl = newVariantPickerSource.dataset.productUrl;

      if (newProductId && newProductUrl && this.dataset.productId !== newProductId) {
        newProduct = { id: newProductId, url: newProductUrl };
      }

      this.dataset.productId = newProductId;
      this.dataset.productUrl = newProductUrl;
    }

    morph(this, newVariantPickerSource, {
      ...MORPH_OPTIONS,
      getNodeKey: (node) => {
        if (!(node instanceof HTMLElement)) return undefined;
        const key = node.dataset.key;
        return key;
      },
    });
    this.updateVariantPickerCss();

    return newProduct;
  }

  updateVariantPickerCss() {
    const fieldsets = /** @type {HTMLFieldSetElement[]} */ (this.refs.fieldsets || []);

    // Batch all reads first across all fieldsets to avoid layout thrashing
    const measurements = fieldsets.map((_, index) => this.#getFieldsetMeasurements(index)).filter((m) => m !== null);

    // Batch all writes after all reads
    for (const measurement of measurements) {
      this.#applyFieldsetMeasurements(measurement);
    }
  }

  /**
   * Re-renders the desired element.
   * Morphs a copy of the new element: morph moves nodes out of its source tree, and product select
   * listeners (such as product-price) read their own updated markup from the same `newHtml`.
   * @param {Document} newHtml - The new HTML.
   * @param {string} elementSelector - The selector of the element to re-render.
   */
  updateElement(newHtml, elementSelector) {
    const element = this.closest(elementSelector);
    const newElement = newHtml.querySelector(elementSelector);

    if (!element || !newElement) {
      throw new Error(`No new element source found for ${elementSelector}`);
    }

    morph(element, newElement.cloneNode(true));
  }

  /**
   * Re-renders the entire main content.
   * @param {Document} newHtml - The new HTML.
   */
  updateMain(newHtml) {
    const main = document.querySelector('main');
    const newMain = newHtml.querySelector('main');

    if (!main || !newMain) {
      throw new Error('No new main source found');
    }

    morph(main, newMain);
  }

  /**
   * Gets the selected option.
   * @returns {HTMLInputElement | HTMLOptionElement | undefined} The selected option.
   */
  get selectedOption() {
    const selectedOption = this.querySelector('select option[selected], fieldset input:checked');

    if (!(selectedOption instanceof HTMLInputElement || selectedOption instanceof HTMLOptionElement)) {
      return undefined;
    }

    return selectedOption;
  }

  /**
   * Gets all the selected options.
   * @returns {{name: string, value: string}[]} All the currently selected options.
   */
  getAllSelectedOptions() {
    /** @type {{name: string, value: string}[]} */
    const options = [];

    // For <select> elements, use .selectedOptions to get the current selection
    // (the [selected] HTML attribute only reflects the initial state, not user changes)
    for (const select of this.querySelectorAll('select')) {
      const selected = select.selectedOptions[0];
      if (selected?.dataset?.optionName) {
        options.push({ name: selected.dataset.optionName, value: selected.value });
      }
    }

    // For radio/checkbox fieldsets, :checked reflects the current state
    /** @type {NodeListOf<HTMLInputElement>} */
    const checkedInputs = this.querySelectorAll('fieldset input:checked');
    for (const input of checkedInputs) {
      if (input.dataset?.optionName) {
        options.push({ name: input.dataset.optionName, value: input.value });
      }
    }

    return options;
  }

  /**
   * Gets the selected option ID.
   * @returns {string | undefined} The selected option ID.
   */
  get selectedOptionId() {
    const { selectedOption } = this;
    if (!selectedOption) return undefined;
    const { optionValueId } = selectedOption.dataset;

    if (!optionValueId) {
      throw new Error('No option value ID found');
    }

    return optionValueId;
  }

  /**
   * Gets the selected options values.
   * @returns {string[]} The selected options values.
   */
  get selectedOptionsValues() {
    /** @type HTMLElement[] */
    const selectedOptions = Array.from(this.querySelectorAll('select option[selected], fieldset input:checked'));

    return selectedOptions.map((option) => {
      const { optionValueId } = option.dataset;

      if (!optionValueId) throw new Error('No option value ID found');

      return optionValueId;
    });
  }
}

if (!customElements.get('variant-picker')) {
  customElements.define('variant-picker', VariantPicker);
}
