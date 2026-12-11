import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { detailsForHash, matchingBlock } from '../assets/gamma-key-specifications.js';

/** @param {Record<string, string>} dataset */
const node = (dataset) => ({ dataset });

describe('matchingBlock', () => {
  const ids = { sectionId: 'main', blockId: 'specs', productId: '1', variantId: '11' };

  it('finds the block for the same section, block, product and variant', () => {
    const match = node({ sectionId: 'main', blockId: 'specs', productId: '1', variantId: '11' });
    const candidates = [node({ sectionId: 'other', blockId: 'specs' }), node({ sectionId: 'main', blockId: 'x' }), match];

    assert.equal(matchingBlock(candidates, ids), match);
  });

  it('rejects a block rendered for another product or variant', () => {
    assert.equal(matchingBlock([node({ sectionId: 'main', blockId: 'specs', productId: '2', variantId: '11' })], ids), null);
    assert.equal(matchingBlock([node({ sectionId: 'main', blockId: 'specs', productId: '1', variantId: '12' })], ids), null);
  });

  it('skips the product check when the response names no product', () => {
    const match = node({ sectionId: 'main', blockId: 'specs', productId: '1', variantId: '11' });

    assert.equal(matchingBlock([match], { ...ids, productId: undefined }), match);
  });

  it('returns null when the response has no copy of the block', () => {
    assert.equal(matchingBlock([], ids), null);
    assert.equal(matchingBlock([{}], ids), null);
  });
});

describe('detailsForHash', () => {
  const rows = [{ id: 'gamma-included-in-the-set-main' }, { id: 'gamma-technical-specifications-main' }];
  const root = { querySelectorAll: () => rows };

  it('finds the details the hash names', () => {
    assert.equal(detailsForHash(root, '#gamma-technical-specifications-main'), rows[1]);
  });

  it('decodes the hash', () => {
    const encoded = [{ id: 'spécifications' }];

    assert.equal(detailsForHash({ querySelectorAll: () => encoded }, '#sp%C3%A9cifications'), encoded[0]);
  });

  it('returns null for an empty, malformed or unknown hash, or no root', () => {
    assert.equal(detailsForHash(root, ''), null);
    assert.equal(detailsForHash(root, '#'), null);
    assert.equal(detailsForHash(root, '#%E0%A4%A'), null);
    assert.equal(detailsForHash(root, '#missing'), null);
    assert.equal(detailsForHash(null, '#gamma-technical-specifications-main'), null);
  });
});
