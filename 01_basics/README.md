# 01. Basics

Values in JavaScript have a type at runtime: number, string, boolean, null, undefined, bigint, symbol and object (arrays and functions are objects). Declare with `const` by default and `let` when you need to reassign. Avoid `var`: it is function scoped and hoisted, which causes surprising bugs.

Two things trip up most beginners. Numbers are 64-bit floating point, so `0.1 + 0.2` is not exactly `0.3`, and integers above 2^53 lose precision (use `BigInt` there). And input from `prompt()`, a form or the command line is always a string, so convert it explicitly and check for `NaN`.

## Files

| File | Topic | From the original repo |
| --- | --- | --- |
| [`01_variables_and_types.js`](01_variables_and_types.js) | Variables and types |  |
| [`02_operators.js`](02_operators.js) | Operators |  |
| [`03_strings_and_templates.js`](03_strings_and_templates.js) | Strings and template literals |  |
| [`04_type_conversion.js`](04_type_conversion.js) | Type conversion |  |
| [`05_add_numbers.js`](05_add_numbers.js) | Add two numbers | `add_func.js` |
| [`06_swap.js`](06_swap.js) | Swap two values without a third variable | `swap.js` |

## Run

```bash
node 01_basics/01_variables_and_types.js
for f in 01_basics/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Write `celsiusToFahrenheit(c)` and print a table from -10 to 40 in steps of 10.
2. Predict, then check: `[] + []`, `[] + {}`, `"3" * "4"`, `true + 1`, `null + 1`, `undefined + 1`.
3. Read two numbers from `process.argv`, and print a clear error when either one is not a number.
