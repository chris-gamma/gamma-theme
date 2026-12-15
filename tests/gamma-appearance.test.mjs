import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { STORAGE_KEY, nextChoice, readChoice } from '../assets/gamma-appearance.js';

/** @param {Record<string, string>} values */
const storage = (values) => ({ getItem: (/** @type {string} */ key) => values[key] ?? null });

describe('nextChoice', () => {
  it('goes from System to the appearance the device isn’t showing, then the other, then back', () => {
    assert.equal(nextChoice('system', 'light'), 'dark');
    assert.equal(nextChoice('dark', 'light'), 'light');
    assert.equal(nextChoice('light', 'light'), 'system');

    assert.equal(nextChoice('system', 'dark'), 'light');
    assert.equal(nextChoice('light', 'dark'), 'dark');
    assert.equal(nextChoice('dark', 'dark'), 'system');
  });
});

describe('readChoice', () => {
  it('reads a stored Light or Dark', () => {
    assert.equal(readChoice(storage({ [STORAGE_KEY]: 'light' })), 'light');
    assert.equal(readChoice(storage({ [STORAGE_KEY]: 'dark' })), 'dark');
  });

  it('counts nothing stored, or any other value, as System', () => {
    assert.equal(readChoice(storage({})), 'system');
    assert.equal(readChoice(storage({ [STORAGE_KEY]: 'system' })), 'system');
    assert.equal(readChoice(storage({ [STORAGE_KEY]: 'Dark' })), 'system');
    assert.equal(readChoice(storage({ [STORAGE_KEY]: '' })), 'system');
  });

  it('gives null when storage throws', () => {
    const throwing = {
      getItem() {
        throw new Error('SecurityError');
      },
    };
    assert.equal(readChoice(throwing), null);
  });
});
