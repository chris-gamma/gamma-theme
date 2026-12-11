import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { informationOwner } from '../assets/product-information-accordion.js';

/**
 * An element whose `closest` answers from a map of selectors to ancestors.
 * @param {Record<string, unknown>} ancestors
 */
const element = (ancestors) => ({ closest: (/** @type {string} */ selector) => ancestors[selector] ?? null });

describe('informationOwner', () => {
  it('takes the product component around the rows', () => {
    const component = {};

    assert.equal(informationOwner(element({ 'product-component': component })), component);
  });

  it("takes its section's product component for rows below the grid", () => {
    const component = {};
    const section = { querySelector: (/** @type {string} */ selector) => (selector === 'product-component' ? component : null) };

    assert.equal(informationOwner(element({ '.shopify-section': section })), component);
  });

  it('prefers the product component around the rows to the section’s first one', () => {
    const around = {};
    const section = { querySelector: () => ({}) };

    assert.equal(informationOwner(element({ 'product-component': around, '.shopify-section': section })), around);
  });

  it('has no owner without a product component', () => {
    assert.equal(informationOwner(element({})), null);
    assert.equal(informationOwner(element({ '.shopify-section': { querySelector: () => null } })), null);
  });
});
