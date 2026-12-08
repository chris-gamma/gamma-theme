import { Component } from '@theme/component';

/**
 * The store status row keeps to one line by giving way one item at a time, in this order: the store
 * links fold into one button (step 1), the language name becomes its code (2), the announcement is
 * cut to a button that opens it (3), the phone drops "Call us" (4), the hours take their short form
 * (5) and, on a phone with an announcement, the number gives way to "Call" (6). Container queries in
 * the section set the usual step for each width; this element corrects it when the actual text is
 * wider or narrower. The store links, the cut announcement and any other button with
 * `aria-controls` in the row open a panel under it, one at a time.
 */

export const LAST_STEP = 6;

/**
 * Picks the least compaction that fits.
 * @param {(step: number) => boolean} fits - Whether the row fits at a step.
 * @param {number} [first] - The first step to try.
 * @returns {number} The first step that fits, or the last step when none does.
 */
export function chooseStep(fits, first = 0) {
  for (let step = first; step < LAST_STEP; step++) {
    if (fits(step)) return step;
  }
  return LAST_STEP;
}

const MOTION_MS = 150;

/**
 * @typedef {object} StatusRowRefs
 * @property {HTMLElement} inner
 */

/** @extends {Component<StatusRowRefs>} */
class GammaStatusRow extends Component {
  requiredRefs = ['inner'];

  /** @type {ResizeObserver | undefined} */
  #observer;
  #width = 0;
  /** @type {number | undefined} The step of the last fit. */
  #step;
  /** @type {{ left: number, width: number }[]} The cells' boxes at the last fit. */
  #boxes = [];
  /** @type {ReturnType<typeof setTimeout> | undefined} The opening status's next change. */
  #hoursTimer;

  connectedCallback() {
    super.connectedCallback();

    this.#observer = new ResizeObserver(([entry]) => {
      const width = entry?.contentRect.width ?? 0;
      if (width === this.#width) return;
      const resized = this.#width > 0;
      this.#width = width;
      this.fit(resized);
    });
    this.#observer.observe(this);
    // `ready` may settle before the body font is even requested, so each font that loads later
    // refits too.
    document.fonts?.ready.then(this.#refit);
    document.fonts?.addEventListener('loadingdone', this.#refit);

    this.addEventListener('click', this.#onClick);
    this.addEventListener('focusout', this.#onFocusOut);

    // The opening status updates at its next change, and when the page is shown again.
    this.#showHours();
    document.addEventListener('visibilitychange', this.#showHours);
    window.addEventListener('pageshow', this.#showHours);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.#observer?.disconnect();
    document.fonts?.removeEventListener('loadingdone', this.#refit);
    this.removeEventListener('click', this.#onClick);
    this.removeEventListener('focusout', this.#onFocusOut);
    document.removeEventListener('click', this.#onDocumentClick);
    document.removeEventListener('keydown', this.#onKeydown);
    document.removeEventListener('visibilitychange', this.#showHours);
    window.removeEventListener('pageshow', this.#showHours);
    clearTimeout(this.#hoursTimer);
  }

  /**
   * Measures every step in one task, so nothing paints in between.
   * @param {boolean} [animate] - Whether to animate the change, as when the window is resized.
   */
  fit(animate = false) {
    const { inner } = this.refs;

    // The usual step comes from the container queries, read back through a custom property, as is
    // the first step to try (a phone row with an announcement always cuts it).
    delete this.dataset.step;
    const style = getComputedStyle(inner);
    const usual = Number.parseInt(style.getPropertyValue('--gamma-status-step'), 10) || 0;
    const first = Number.parseInt(style.getPropertyValue('--gamma-status-first'), 10) || 0;

    // The row clips its overflow, so scrollWidth can't show it; the cells' widths are compared with
    // the room inside the page margins instead (a whole announcement at its whole width, a cut one
    // at the width the section keeps for its first words).
    const room = inner.clientWidth - parseFloat(style.paddingInlineStart) - parseFloat(style.paddingInlineEnd);
    this.dataset.measuring = '';
    const step = chooseStep((step) => {
      this.dataset.step = String(step);
      return this.#cellsWidth() <= room + 0.5;
    }, first);
    delete this.dataset.measuring;

    if (step === usual) {
      delete this.dataset.step;
    } else {
      this.dataset.step = String(step);
    }

    // The container queries may already have changed the step as the width changed, so the change
    // is judged against the last fit, and the cells slide from where they were then.
    const boxes = this.#cellBoxes();
    const previous = this.#step;
    this.#step = step;

    // A panel whose button the new step hides closes with it.
    const toggle = this.#openToggle;
    if (toggle && !toggle.getClientRects().length) this.#setOpen(null);

    if (step === previous) {
      this.#boxes = boxes;
      return;
    }
    if (animate && previous !== undefined) this.#slideFrom(this.#boxes, boxes);
    this.#boxes = boxes;
    this.dispatchEvent(new CustomEvent('gamma-status-row:fit', { detail: { step } }));
  }

  #refit = () => this.fit();

  /** Writes the current opening status (gamma-hours-status.js) and waits for its next change. */
  #showHours = () => {
    clearTimeout(this.#hoursTimer);
    if (document.visibilityState === 'hidden') return;
    const result = /** @type {any} */ (globalThis).gammaHoursStatus?.showHours(this, Date.now() / 1000);
    if (!result) return;
    if (result.changed && this.#step !== undefined) this.fit();
    if (result.next !== null) {
      this.#hoursTimer = setTimeout(this.#showHours, result.next * 1000 - Date.now() + 250);
    }
  };

  #cellsWidth() {
    let width = 0;
    for (const cell of this.refs.inner.children) width += cell.getBoundingClientRect().width;
    return width;
  }

  /** Layout boxes, which a running slide doesn't move. */
  #cellBoxes() {
    return [...this.refs.inner.children].map((cell) =>
      cell instanceof HTMLElement ? { left: cell.offsetLeft, width: cell.offsetWidth } : { left: 0, width: 0 }
    );
  }

  /**
   * Cells slide from where they were, and those whose content changed fade in.
   * @param {{ left: number, width: number }[]} before
   * @param {{ left: number, width: number }[]} after
   */
  #slideFrom(before, after) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    [...this.refs.inner.children].forEach((cell, index) => {
      const old = before[index];
      const now = after[index];
      if (!old || !now) return;
      const dx = old.left - now.left;
      /** @type {Keyframe} */
      const from = {};
      if (Math.abs(dx) >= 1) from.transform = `translateX(${dx}px)`;
      if (Math.abs(old.width - now.width) >= 1) from.opacity = 0.3;
      if (!Object.keys(from).length) return;
      for (const animation of cell.getAnimations()) animation.cancel();
      cell.animate([from, {}], { duration: MOTION_MS, easing: 'ease-out' });
    });
  }

  /** @returns {HTMLButtonElement | null} */
  get #openToggle() {
    return this.querySelector('button[aria-controls][aria-expanded="true"]');
  }

  /** @param {HTMLButtonElement | null} toggle - The toggle to open, or null to close the open one. */
  #setOpen(toggle) {
    for (const button of this.querySelectorAll('button[aria-controls]')) {
      button.setAttribute('aria-expanded', String(button === toggle));
    }
    if (toggle) {
      document.addEventListener('click', this.#onDocumentClick);
      document.addEventListener('keydown', this.#onKeydown);
    } else {
      document.removeEventListener('click', this.#onDocumentClick);
      document.removeEventListener('keydown', this.#onKeydown);
    }
  }

  /** @param {MouseEvent} event */
  #onClick = (event) => {
    const target = /** @type {Element} */ (event.target);
    const toggle = target.closest?.('button[aria-controls]');
    if (!(toggle instanceof HTMLButtonElement) || !this.contains(toggle)) return;
    this.#setOpen(toggle.getAttribute('aria-expanded') === 'true' ? null : toggle);
  };

  /** @param {KeyboardEvent} event */
  #onKeydown = (event) => {
    const toggle = this.#openToggle;
    if (event.key !== 'Escape' || !toggle) return;
    this.#setOpen(null);
    toggle.focus();
  };

  /** @param {FocusEvent} event */
  #onFocusOut = (event) => {
    const next = /** @type {Node | null} */ (event.relatedTarget);
    const toggle = this.#openToggle;
    // Focus that goes nowhere, as when the open panel's text is clicked, keeps it open; a click
    // elsewhere closes it through the document.
    if (toggle && next && !toggle.parentElement?.contains(next)) this.#setOpen(null);
  };

  /**
   * A click anywhere but the open panel and its button closes it.
   * @param {MouseEvent} event
   */
  #onDocumentClick = (event) => {
    const toggle = this.#openToggle;
    if (toggle?.parentElement?.contains(/** @type {Node} */ (event.target))) return;
    this.#setOpen(null);
  };
}

if (!customElements.get('gamma-status-row')) {
  customElements.define('gamma-status-row', GammaStatusRow);
}
