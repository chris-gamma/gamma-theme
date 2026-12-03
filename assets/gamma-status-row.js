import { Component } from '@theme/component';

/**
 * The store status row keeps to one line by compacting its cells one step at a time
 * (shorter hours label, number without "Call us", language code, directions icon, short hours,
 * phone icon) and only then cutting the announcement. Container queries in the section set the
 * usual step for each width; this element corrects it when the actual text is wider or narrower.
 */

export const LAST_STEP = 6;

/**
 * Picks the least compaction that fits.
 * @param {(step: number) => boolean} fits - Whether the row fits at a step with the announcement whole.
 * @returns {{ step: number, cut: boolean }} The step, and whether the announcement must still be cut.
 */
export function chooseStep(fits) {
  for (let step = 0; step <= LAST_STEP; step++) {
    if (fits(step)) return { step, cut: false };
  }
  return { step: LAST_STEP, cut: true };
}

/**
 * @typedef {object} StatusRowRefs
 * @property {HTMLElement} inner
 * @property {HTMLButtonElement} [toggle] - A cut announcement; expanded, it covers the row with the whole text.
 */

/** @extends {Component<StatusRowRefs>} */
class GammaStatusRow extends Component {
  requiredRefs = ['inner'];

  /** @type {ResizeObserver | undefined} */
  #observer;
  #width = 0;
  #fitPending = false;

  connectedCallback() {
    super.connectedCallback();

    this.#observer = new ResizeObserver(([entry]) => {
      const width = entry?.contentRect.width ?? 0;
      if (width === this.#width) return;
      this.#width = width;
      this.fit();
    });
    this.#observer.observe(this);
    document.fonts?.ready.then(() => this.fit());

    this.refs.toggle?.addEventListener('click', this.#toggle);
    this.addEventListener('keydown', this.#onKeydown);
    this.addEventListener('focusout', this.#onFocusOut);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.#observer?.disconnect();
    this.refs.toggle?.removeEventListener('click', this.#toggle);
    this.removeEventListener('keydown', this.#onKeydown);
    this.removeEventListener('focusout', this.#onFocusOut);
    document.removeEventListener('click', this.#onDocumentClick);
  }

  /** Measures every step in one task, so nothing paints in between. */
  fit() {
    // Measuring hides the announcement's buttons for a moment, which would drop their keyboard
    // focus; wait until focus leaves the announcement.
    if (this.#isOpen || this.#announcement?.contains(document.activeElement)) {
      this.#fitPending = true;
      return;
    }
    this.#fitPending = false;

    const { inner } = this.refs;
    const previousStep = this.dataset.step;
    const previousCut = this.dataset.cut;

    // The usual step comes from the container queries; it is read back through a custom property.
    delete this.dataset.step;
    delete this.dataset.cut;
    const usual = Number.parseInt(getComputedStyle(inner).getPropertyValue('--gamma-status-step'), 10) || 0;

    // The row clips its overflow, so scrollWidth can't show it; the cells' widths are compared with
    // the room inside the page margins instead (the announcement at its whole width while measuring).
    const style = getComputedStyle(inner);
    const room = inner.clientWidth - parseFloat(style.paddingInlineStart) - parseFloat(style.paddingInlineEnd);
    this.dataset.measuring = '';
    const result = chooseStep((step) => {
      this.dataset.step = String(step);
      return this.#cellsWidth() <= room + 0.5;
    });
    delete this.dataset.measuring;

    if (result.step === usual && !result.cut) {
      delete this.dataset.step;
    } else {
      this.dataset.step = String(result.step);
    }
    if (result.cut) this.dataset.cut = '';

    if (previousStep === this.dataset.step && previousCut === this.dataset.cut) return;
    this.dispatchEvent(new CustomEvent('gamma-status-row:fit', { detail: result }));
  }

  /** The row's cells side by side; store links count one by one. */
  #cellsWidth() {
    let width = 0;
    for (const cell of this.refs.inner.children) {
      const cells = cell.classList.contains('gamma-status-row__store-links') ? cell.children : [cell];
      for (const part of cells) width += part.getBoundingClientRect().width;
    }
    return width;
  }

  get #announcement() {
    return this.querySelector('.gamma-status-row__announcement');
  }

  get #isOpen() {
    return this.refs.toggle?.getAttribute('aria-expanded') === 'true';
  }

  /** @param {boolean} open */
  #setOpen(open) {
    const { toggle } = this.refs;
    if (!toggle) return;

    toggle.setAttribute('aria-expanded', String(open));
    if (open) {
      document.addEventListener('click', this.#onDocumentClick);
    } else {
      document.removeEventListener('click', this.#onDocumentClick);
      this.fit();
    }
  }

  #toggle = () => {
    this.#setOpen(!this.#isOpen);
  };

  /** @param {KeyboardEvent} event */
  #onKeydown = (event) => {
    if (event.key !== 'Escape' || !this.#isOpen) return;
    event.stopPropagation();
    this.#setOpen(false);
    this.refs.toggle?.focus();
  };

  /** @param {FocusEvent} event */
  #onFocusOut = (event) => {
    const next = /** @type {Node | null} */ (event.relatedTarget);
    if (this.#isOpen) {
      if (next && this.contains(next)) return;
      this.#setOpen(false);
    } else if (this.#fitPending && !(next && this.#announcement?.contains(next))) {
      queueMicrotask(() => this.fit());
    }
  };

  /** @param {MouseEvent} event */
  #onDocumentClick = (event) => {
    if (this.contains(/** @type {Node} */ (event.target))) return;
    this.#setOpen(false);
  };
}

if (!customElements.get('gamma-status-row')) {
  customElements.define('gamma-status-row', GammaStatusRow);
}
