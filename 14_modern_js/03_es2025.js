// ES2025 highlights
// Set methods, iterator helpers, Promise.try, RegExp.escape, JSON modules
// (import attributes), Float16Array, duplicate named capture groups.
// Requires: Node 24+
//
// Run: node 14_modern_js/03_es2025.js

if (import.meta.main) {
  const a = new Set([1, 2, 3]);
  const b = new Set([3, 4]);
  console.log('union:', [...a.union(b)], ' symmetricDifference:', [...a.symmetricDifference(b)]);
  console.log('isDisjointFrom:', a.isDisjointFrom(new Set([9])));

  console.log('iterator helpers:', [1, 2, 3, 4].values().filter((n) => n > 1).map((n) => n * 10).toArray());

  const value = await Promise.try(() => JSON.parse('{"ok":true}'));
  console.log('Promise.try:', value);

  const userInput = 'price: $5.00 (approx)';
  console.log('RegExp.escape:', RegExp.escape('$5.00'), new RegExp(RegExp.escape('$5.00')).test(userInput));

  const { default: pkg } = await import('../package.json', { with: { type: 'json' } });
  console.log('JSON module import, package name:', pkg.name);

  const halfs = new Float16Array([1.5, 65504, 70000]);
  console.log('Float16Array:', [...halfs]);

  const date = /(?<year>\d{4})-\d\d|\d\d\/(?<year>\d{4})/;
  console.log('duplicate named groups:', '12/2026'.match(date).groups.year);
}
