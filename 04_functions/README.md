# 04. Functions

Functions are values: you can store them, pass them to other functions and return them. That is what makes callbacks, `map`/`filter`/`reduce`, and closures work.

Arrow functions are shorter and do not have their own `this`, which is usually what you want inside callbacks. Use a regular method when the function needs its own `this`.

A closure is a function that keeps access to variables from the scope where it was created, even after that scope has finished. Counters, `once`, `memoize` and `debounce` in this folder are all closures.

## Files

| File | Topic |
| --- | --- |
| [`01_declarations_and_arrows.js`](01_declarations_and_arrows.js) | Function declarations, expressions and arrow functions |
| [`02_parameters.js`](02_parameters.js) | Default, rest and destructured parameters |
| [`03_closures.js`](03_closures.js) | Closures |
| [`04_recursion.js`](04_recursion.js) | Recursion |
| [`05_higher_order.js`](05_higher_order.js) | Higher-order functions |

## Run

```bash
node 04_functions/01_declarations_and_arrows.js
for f in 04_functions/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Write `throttle(fn, ms)`: like `debounce`, but runs at most once per `ms`.
2. Write a recursive `deepEqual(a, b)` for plain objects and arrays.
3. Write `curry(fn)` so that `curry((a, b, c) => a + b + c)(1)(2)(3)` returns 6.
