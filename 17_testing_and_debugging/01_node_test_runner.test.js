// Testing with the built-in node:test runner
// No framework to install. describe/it group tests, node:assert checks
// results, and mock replaces functions and timers.
//
// Run: node --test "17_testing_and_debugging/*.test.js"
//  or: npm test   (runs every *.test.js in the repository)

import { describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';
import { slugify, fetchTitle, retryLater } from './slugify.js';

describe('slugify', () => {
  it('lower-cases and joins words with dashes', () => {
    assert.equal(slugify('Hello World'), 'hello-world');
  });

  it('removes accents and punctuation', () => {
    assert.equal(slugify('  Crème brûlée, please!  '), 'creme-brulee-please');
  });

  it('respects maxLength without a trailing dash', () => {
    assert.equal(slugify('one two three', { maxLength: 8 }), 'one-two');
  });

  it('rejects non-strings', () => {
    assert.throws(() => slugify(42), { name: 'TypeError' });
  });

  // Table-driven tests
  for (const [input, expected] of [
    ['a--b', 'a-b'],
    ['---', ''],
    ['JS 2026', 'js-2026'],
  ]) {
    it(`slugify(${JSON.stringify(input)}) is ${JSON.stringify(expected)}`, () => {
      assert.equal(slugify(input), expected);
    });
  }
});

describe('fetchTitle with a mocked fetch', () => {
  it('extracts the title', async () => {
    const fakeFetch = mock.fn(async () => ({ ok: true, text: async () => '<title>Docs</title>' }));
    assert.equal(await fetchTitle(fakeFetch, 'https://example.com'), 'Docs');
    assert.equal(fakeFetch.mock.callCount(), 1);
    assert.deepEqual(fakeFetch.mock.calls[0].arguments, ['https://example.com']);
  });

  it('rejects on HTTP errors', async () => {
    const fakeFetch = async () => ({ ok: false, status: 503 });
    await assert.rejects(fetchTitle(fakeFetch, 'x'), /HTTP 503/);
  });
});

describe('mocked timers', () => {
  it('runs a delayed callback without waiting', async () => {
    mock.timers.enable({ apis: ['setTimeout'] });
    try {
      const pending = retryLater(() => 'done', 60_000);
      mock.timers.tick(60_000);
      assert.equal(await pending, 'done');
    } finally {
      mock.timers.reset();
    }
  });
});
