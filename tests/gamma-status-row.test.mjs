import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { LAST_STEP, chooseStep } from '../assets/gamma-status-row.js';

describe('chooseStep', () => {
  it('keeps the full row when it fits', () => {
    assert.deepEqual(chooseStep(() => true), { step: 0, cut: false });
  });

  it('takes the first step that fits, trying them in order', () => {
    /** @type {number[]} */
    const tried = [];
    const result = chooseStep((step) => {
      tried.push(step);
      return step >= 3;
    });

    assert.deepEqual(result, { step: 3, cut: false });
    assert.deepEqual(tried, [0, 1, 2, 3]);
  });

  it('cuts the announcement only after the last step', () => {
    assert.deepEqual(chooseStep((step) => step === LAST_STEP), { step: LAST_STEP, cut: false });
    assert.deepEqual(chooseStep(() => false), { step: LAST_STEP, cut: true });
  });
});
