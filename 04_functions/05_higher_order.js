// Higher-order functions
// Functions that take or return functions: map, filter, reduce, compose,
// debounce.
//
// Run: node 04_functions/05_higher_order.js

export const compose =
  (...fns) =>
  (x) =>
    fns.reduceRight((acc, fn) => fn(acc), x);

export const pipe =
  (...fns) =>
  (x) =>
    fns.reduce((acc, fn) => fn(acc), x);

export function memoize(fn) {
  const cache = new Map();
  return (arg) => {
    if (!cache.has(arg)) cache.set(arg, fn(arg));
    return cache.get(arg);
  };
}

export function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

if (import.meta.main) {
  const nums = [1, 2, 3, 4, 5, 6];
  const evensSquared = nums.filter((n) => n % 2 === 0).map((n) => n * n);
  const total = nums.reduce((sum, n) => sum + n, 0);
  console.log('evens squared:', evensSquared, ' total:', total);

  const slugify = pipe(
    (s) => s.trim(),
    (s) => s.toLowerCase(),
    (s) => s.replace(/[^a-z0-9]+/g, '-'),
    (s) => s.replace(/^-+|-+$/g, ''),
  );
  console.log('slugify:', slugify('  Hello World, JS!  '));
  console.log('compose(inc, double)(5):', compose((x) => x + 1, (x) => x * 2)(5));

  let calls = 0;
  const slowSquare = memoize((n) => {
    calls++;
    return n * n;
  });
  slowSquare(9);
  slowSquare(9);
  console.log('memoized calls:', calls);

  const log = debounce((msg) => console.log('debounced:', msg), 20);
  log('a');
  log('b');
  log('c'); // only this one prints
}
