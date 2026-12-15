import { Component } from '@theme/component';

/**
 * The visitor's appearance: System (follow the device), Light or Dark. Light and Dark are kept in this
 * device's local storage and carried by the root's `data-gamma-appearance`, which the dark appearance's
 * CSS reads; System removes both. The head script in `snippets/gamma-appearance.liquid` applies the
 * stored choice before first paint; this module applies a new choice and, when a page is shown again
 * (Back, another tab), takes up a choice made elsewhere. When storage is unavailable a choice lasts for
 * the page.
 */

/** @typedef {'system' | 'light' | 'dark'} Choice */

export const STORAGE_KEY = 'gamma-appearance:choice';

/**
 * The choice after a press: from System to the appearance the device isn't showing, so the first
 * press always changes what the visitor sees, then to the other one, then back to System.
 * @param {Choice} choice
 * @param {'light' | 'dark'} device - The device's appearance.
 * @returns {Choice}
 */
export function nextChoice(choice, device) {
  if (choice === 'system') return device === 'dark' ? 'light' : 'dark';
  return choice === device ? 'system' : device;
}

/**
 * Reads the stored choice: anything but Light or Dark is System. The head script repeats this check.
 * @param {Pick<Storage, 'getItem'>} [storage]
 * @returns {Choice | null} The choice, or null when storage is unavailable.
 */
export function readChoice(storage) {
  try {
    const value = (storage ?? localStorage).getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : 'system';
  } catch {
    return null;
  }
}

/**
 * @param {Choice} choice
 * @returns {boolean} Whether the choice was stored.
 */
function storeChoice(choice) {
  try {
    if (choice === 'system') {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, choice);
    }
    return true;
  } catch {
    return false;
  }
}

/** @returns {Choice} The choice the page shows. */
function currentChoice() {
  const value = document.documentElement.dataset.gammaAppearance;
  return value === 'light' || value === 'dark' ? value : 'system';
}

/** @returns {'light' | 'dark'} */
function deviceAppearance() {
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

const CHANGE = 'gamma-appearance:change';
let switching = 0;

/**
 * Shows a choice at once: transitions are off until the new colours have painted, so no fade runs.
 * @param {Choice} choice
 */
function applyChoice(choice) {
  if (choice === currentChoice()) return;
  const root = document.documentElement;
  const id = ++switching;
  root.dataset.gammaAppearanceSwitching = '';
  if (choice === 'system') {
    delete root.dataset.gammaAppearance;
  } else {
    root.dataset.gammaAppearance = choice;
  }
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (id === switching) delete root.dataset.gammaAppearanceSwitching;
    })
  );
  document.dispatchEvent(new CustomEvent(CHANGE, { detail: { choice } }));
}

/** A choice storage refused, which holds for this page instead of the stored one. */
let unstored = false;

/**
 * Applies and stores the visitor's choice.
 * @param {Choice} choice
 */
function choose(choice) {
  unstored = !storeChoice(choice);
  applyChoice(choice);
}

/** Takes up the stored choice, which another page may have changed. */
function sync() {
  if (unstored) return;
  const stored = readChoice();
  if (stored) applyChoice(stored);
}

let listening = false;

function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener('pageshow', sync);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') sync();
  });
  sync();
}

/**
 * @typedef {object} ToggleRefs
 * @property {HTMLButtonElement} button
 * @property {HTMLElement} status - The live region that announces a new choice.
 */

/**
 * The status row's button, which moves through the choices. Its icon and accessible name follow the
 * root attribute through CSS; the module adds the tooltip and announces each change.
 * @extends {Component<ToggleRefs>}
 */
class GammaAppearanceToggle extends Component {
  requiredRefs = ['button', 'status'];

  connectedCallback() {
    super.connectedCallback();
    listen();
    this.refs.button.addEventListener('click', this.#onClick);
    document.addEventListener(CHANGE, this.#update);
    this.#update();
  }

  // A section re-render morphs the markup back to the server's, which can't know the choice.
  updatedCallback() {
    super.updatedCallback();
    this.#update();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.refs.button.removeEventListener('click', this.#onClick);
    document.removeEventListener(CHANGE, this.#update);
  }

  /** @param {Choice} choice */
  #name(choice) {
    return this.querySelector(`.gamma-appearance__name[data-choice="${choice}"]`)?.textContent?.trim() ?? '';
  }

  #onClick = () => {
    const choice = nextChoice(currentChoice(), deviceAppearance());
    choose(choice);
    this.refs.status.textContent = this.#name(choice);
  };

  #update = () => {
    this.refs.button.title = this.#name(currentChoice());
  };
}

/**
 * The phone menu's radio group, which sets the choice directly. The radios carry
 * `data-skip-node-update`, so a re-render of the header keeps the one checked.
 */
class GammaAppearanceMenu extends Component {
  connectedCallback() {
    super.connectedCallback();
    listen();
    this.addEventListener('change', this.#onChange);
    document.addEventListener(CHANGE, this.#update);
    this.#update();
  }

  updatedCallback() {
    super.updatedCallback();
    this.#update();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('change', this.#onChange);
    document.removeEventListener(CHANGE, this.#update);
  }

  /** @param {Event} event */
  #onChange = (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || !input.checked) return;
    if (input.value === 'system' || input.value === 'light' || input.value === 'dark') choose(input.value);
  };

  #update = () => {
    const choice = currentChoice();
    for (const input of this.querySelectorAll('input[type="radio"]')) {
      if (input instanceof HTMLInputElement) input.checked = input.value === choice;
    }
  };
}

if (!customElements.get('gamma-appearance-toggle')) {
  customElements.define('gamma-appearance-toggle', GammaAppearanceToggle);
}

if (!customElements.get('gamma-appearance-menu')) {
  customElements.define('gamma-appearance-menu', GammaAppearanceMenu);
}
