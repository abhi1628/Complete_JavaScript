// Iterator helpers (ES2025)
// Iterators now have map, filter, take, drop, flatMap, reduce, toArray,
// some, every and find. They are lazy: nothing runs until values are pulled.
// Requires: Node 22+
//
// Run: node 13_iterators_generators/03_iterator_helpers.js

import { naturals } from './02_generators.js';

export function firstSquaresOfOdds(count) {
  return naturals()
    .filter((n) => n % 2 === 1)
    .map((n) => n * n)
    .take(count)
    .toArray();
}

if (import.meta.main) {
  console.log('first 5 odd squares:', firstSquaresOfOdds(5));
  console.log('sum of 1..100:', naturals().take(100).reduce((a, b) => a + b, 0));
  console.log('drop(3).take(2):', naturals().drop(3).take(2).toArray());

  const map = new Map([['a', 1], ['b', 2], ['c', 3]]);
  console.log('Map keys where value > 1:', map.entries().filter(([, v]) => v > 1).map(([k]) => k).toArray());
  console.log('Iterator.from on a plain iterator:', Iterator.from({ next: () => ({ done: true }) }).toArray());
}
