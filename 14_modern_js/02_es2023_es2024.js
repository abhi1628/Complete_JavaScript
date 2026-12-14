// ES2023 and ES2024 highlights
// Change-array-by-copy (toSorted, toReversed, toSpliced, with), findLast,
// Object.groupBy / Map.groupBy, Promise.withResolvers, Array.fromAsync,
// String isWellFormed, RegExp v flag, resizable ArrayBuffer.
// Requires: Node 22+
//
// Run: node 14_modern_js/02_es2023_es2024.js

export function groupByLength(words) {
  return Object.groupBy(words, (w) => (w.length <= 3 ? 'short' : 'long'));
}

if (import.meta.main) {
  const nums = [5, 1, 4, 2];
  console.log('toSorted:', nums.toSorted(), ' original:', nums);
  console.log('with(0, 9):', nums.with(0, 9), ' findLast even:', nums.findLast((n) => n % 2 === 0));

  console.log('Object.groupBy:', groupByLength(['tea', 'coffee', 'chai', 'pop']));
  const byParity = Map.groupBy(nums, (n) => (n % 2 ? 'odd' : 'even'));
  console.log('Map.groupBy:', byParity);

  const { promise, resolve } = Promise.withResolvers();
  setTimeout(resolve, 5, 'resolved from outside');
  console.log('withResolvers:', await promise);

  async function* gen() {
    yield 1;
    yield 2;
  }
  console.log('Array.fromAsync:', await Array.fromAsync(gen()));

  console.log('isWellFormed:', 'ok'.isWellFormed(), '\uD800'.isWellFormed());
  console.log('v flag set subtraction:', /[\p{L}--[a-z]]/v.test('a'), /[\p{L}--[a-z]]/v.test('Z'));

  const buffer = new ArrayBuffer(4, { maxByteLength: 16 });
  buffer.resize(12);
  console.log('resizable ArrayBuffer:', buffer.byteLength);
}
