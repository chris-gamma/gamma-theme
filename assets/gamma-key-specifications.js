import { Component } from '@theme/component';
import { morph, MORPH_OPTIONS } from '@theme/morph';

/** @typedef {import('@shopify/events').ProductSelectEvent} ProductSelectEvent */

// `StandardEvents.productSelect`, written out so the module loads without the events script.
const PRODUCT_SELECT = 'shopify:product:select';

/**
 * Finds this block's copy in a section response: same section, block and product, rendered for the
 * selected variant.
 *
 * @template T
 * @param {Iterable<T>} candidates
 * @param {{ sectionId?: string, blockId?: string, productId?: string, variantId?: string }} expected
 * @returns {T | null}
 */
export function matchingBlock(candidates, { sectionId, blockId, productId, variantId }) {
  for (const candidate of candidates) {
    const data = /** @type {{ dataset?: DOMStringMap }} */ (candidate).dataset;
    if (!data || data.sectionId !== sectionId || data.blockId !== blockId) continue;
    if (productId && data.productId !== productId) return null;
    if (variantId && data.variantId !== variantId) return null;
    return candidate;
  }
  return null;
}

/**
 * Finds the `details` element a link's hash names inside `root`, or null.
 *
 * @param {{ querySelectorAll(selector: string): Iterable<{ id: string }> } | null | undefined} root
 * @param {string} hash
 */
export function detailsForHash(root, hash) {
  if (!root || !hash.startsWith('#') || hash.length < 2) return null;
  let id;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return null;
  }
  for (const details of root.querySelectorAll('details[id]')) {
    if (details.id === id) return details;
  }
  return null;
}

/**
 * Keeps the key specifications in step with the selected variant, and makes their link open the full
 * specification table. Horizon's variant update morphs only the picker, so this takes the block from the
 * section response and swaps it in once it arrives, easing to the new height. Without
 * JavaScript the block shows the variant in the URL and the link jumps to the table.
 *
 * @typedef {Object} KeySpecificationsRefs
 * @property {HTMLElement} panel
 * @property {HTMLAnchorElement} [all]
 * @extends {Component<KeySpecificationsRefs>}
 */
class GammaKeySpecifications extends Component {
  /** @type {Element | null} */
  #owner = null;
  #generation = 0;
  /** @type {Animation | undefined} */
  #resize;

  connectedCallback() {
    super.connectedCallback();
    this.#owner = this.#ownerOf(this);
    this.#owner?.addEventListener(PRODUCT_SELECT, this.#select);
    this.addEventListener('click', this.#open);
    // Arriving at the table's hash, from Quick Add's link or a shared URL, opens the row it names.
    if (!this.closest('dialog') && window.location.hash) {
      const details = detailsForHash(this.closest('.shopify-section'), window.location.hash);
      // Focus taken while the page is still loading doesn't hold, so the row is revealed once it has loaded.
      if (details instanceof HTMLDetailsElement) {
        const reveal = () => this.#reveal(details, false);
        if (document.readyState === 'complete') {
          reveal();
        } else {
          // A customer who starts scrolling or typing before then keeps their place.
          const waiting = new AbortController();
          const options = { once: true, passive: true, signal: waiting.signal };
          window.addEventListener('load', () => (waiting.abort(), reveal()), options);
          for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) {
            window.addEventListener(type, () => waiting.abort(), options);
          }
        }
      }
    }
  }

  disconnectedCallback() {
    this.#owner?.removeEventListener(PRODUCT_SELECT, this.#select);
    this.removeEventListener('click', this.#open);
    this.#owner = null;
    this.#generation++;
    super.disconnectedCallback();
  }

  /** @param {Element} element */
  #ownerOf(element) {
    return element.closest('product-component') ?? element.closest('.shopify-section, dialog');
  }

  /** @param {MouseEvent} event */
  #open = (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[ref="all"]') : null;
    if (!(link instanceof HTMLAnchorElement) || event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    // In Quick Add the table isn't in the dialog, so the link goes to the product page's table.
    // The product page opens on the variant chosen in the dialog.
    if (this.closest('dialog')) {
      event.preventDefault();
      const url = new URL(this.dataset.productUrl ?? '', window.location.href);
      if (this.dataset.variantId) url.searchParams.set('variant', this.dataset.variantId);
      url.hash = link.hash;
      window.location.assign(url.href);
      return;
    }

    const details = detailsForHash(this.closest('.shopify-section'), link.hash);
    if (!(details instanceof HTMLDetailsElement)) return;
    event.preventDefault();
    this.#reveal(details, true);
  };

  /**
   * Opens a row, scrolls its summary into view and focuses it.
   *
   * @param {HTMLDetailsElement} details
   * @param {boolean} smooth
   */
  #reveal(details, smooth) {
    details.open = true;
    // The summary carries the scroll margin that keeps it below the sticky header.
    const summary = details.querySelector('summary') ?? details;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    summary.scrollIntoView({ block: 'start', behavior: smooth && !reduce ? 'smooth' : 'auto' });
    summary.focus({ preventScroll: true });
  }

  /**
   * Eases from the old height to the new one with the availability notice's timing, so the controls
   * below make one move when both change; at once when motion is reduced.
   *
   * @param {number} from
   */
  #ease(from) {
    this.#resize?.cancel();
    const to = this.getBoundingClientRect().height;
    if (from === to || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = getComputedStyle(document.documentElement);
    const duration = (parseFloat(root.getPropertyValue('--animation-speed-slow')) || 0.2) * 1000;
    const easing = root.getPropertyValue('--ease-out-cubic').trim() || 'ease-out';
    this.style.overflow = 'clip';
    this.#resize = this.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration, easing });
    this.#resize.finished
      .catch(() => {})
      .finally(() => {
        this.style.overflow = '';
      });
  }

  /** @param {Event} event */
  #select = (event) => {
    if (!(event.target instanceof Element) || event.target.closest('product-card')) return;
    if (this.#ownerOf(event.target) !== this.#owner) return;
    const generation = ++this.#generation;

    /** @type {ProductSelectEvent} */ (event).promise
      .then(({ detail }) => {
        if (generation !== this.#generation || !this.isConnected) return;
        const resource = detail?.resource;
        if (!detail || !resource) return;
        const source = matchingBlock(detail.html?.querySelectorAll('gamma-key-specifications') ?? [], {
          sectionId: this.dataset.sectionId,
          blockId: this.dataset.blockId,
          productId: String(detail.newProduct?.id ?? detail.productId ?? '') || undefined,
          variantId: String(resource.id),
        });
        if (!(source instanceof HTMLElement)) return;
        const nextPanel = source.querySelector('[ref="panel"]');
        if (!nextPanel) return;

        const from = this.getBoundingClientRect().height;
        morph(this.refs.panel, nextPanel, { ...MORPH_OPTIONS, childrenOnly: false });
        this.dataset.productId = source.dataset.productId;
        this.dataset.variantId = source.dataset.variantId;
        this.#ease(from);
      })
      .catch(() => {
        // A failed or aborted selection keeps the last confirmed variant's specifications.
      });
  };
}

if (!customElements.get('gamma-key-specifications')) {
  customElements.define('gamma-key-specifications', GammaKeySpecifications);
}
