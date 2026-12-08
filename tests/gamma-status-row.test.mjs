import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { LAST_STEP, chooseStep } from '../assets/gamma-status-row.js';

describe('chooseStep', () => {
  it('keeps the full row when it fits', () => {
    assert.equal(
      chooseStep(() => true),
      0
    );
  });

  it('takes the first step that fits, trying them in order', () => {
    /** @type {number[]} */
    const tried = [];
    const step = chooseStep((step) => {
      tried.push(step);
      return step >= 3;
    });

    assert.equal(step, 3);
    assert.deepEqual(tried, [0, 1, 2, 3]);
  });

  it('starts from the given step', () => {
    /** @type {number[]} */
    const tried = [];
    const step = chooseStep((step) => {
      tried.push(step);
      return true;
    }, 3);

    assert.equal(step, 3);
    assert.deepEqual(tried, [3]);
  });

  it('settles on the last step when nothing fits', () => {
    assert.equal(LAST_STEP, 6);
    assert.equal(
      chooseStep((step) => step === LAST_STEP),
      LAST_STEP
    );
    assert.equal(
      chooseStep(() => false),
      LAST_STEP
    );
  });
});
