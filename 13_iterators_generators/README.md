# 13. Iterators and generators

Anything with a `[Symbol.iterator]()` method works with `for...of`, spread and destructuring. Generators (`function*`) are the easy way to write iterators: `yield` hands out one value and pauses until the next one is requested, so infinite sequences cost nothing.

ES2025 added iterator helpers: `map`, `filter`, `take`, `drop`, `flatMap`, `reduce`, `toArray` and more, directly on iterators. They are lazy, so `naturals().filter(isPrime).take(10)` stops after ten primes.

## Files

| File | Topic |
| --- | --- |
| [`01_iterators.js`](01_iterators.js) | The iteration protocol |
| [`02_generators.js`](02_generators.js) | Generators |
| [`03_iterator_helpers.js`](03_iterator_helpers.js) | Iterator helpers (ES2025) |

## Run

```bash
node 13_iterators_generators/01_iterators.js
for f in 13_iterators_generators/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Write a generator for the primes, then take the first 100 with iterator helpers.
2. Make `LinkedList` from folder 16 work with iterator helpers via `Iterator.from`.
3. Write `zip(...iterables)` as a generator that stops at the shortest input.
