# 03. Loops

Use `for` when you know how many times to loop, `while` when you loop until something happens, and `do...while` when the body must run at least once (like asking for input before checking it).

Use `for...of` to walk the values of arrays, strings, Maps and Sets, and `for...in` (or `Object.entries`) for object keys. `for...in` on an array gives string indexes and also walks inherited properties, so it is the wrong tool there.

`break` leaves a loop, `continue` skips to the next iteration, and a label lets `break` leave an outer loop.

## Files

| File | Topic | From the original repo |
| --- | --- | --- |
| [`01_for_while_do_while.js`](01_for_while_do_while.js) | for, while and do...while |  |
| [`02_multiplication_table.js`](02_multiplication_table.js) | Multiplication table | `print_table.js` |
| [`03_sum_until_negative.js`](03_sum_until_negative.js) | Sum numbers until a stop value | `do_while.js`, `sum_of_pos.js` |
| [`04_for_in_vs_for_of.js`](04_for_in_vs_for_of.js) | for...in versus for...of | `for_in.js` |
| [`05_patterns.js`](05_patterns.js) | Nested loops: text patterns |  |

## Run

```bash
node 03_loops/01_for_while_do_while.js
for f in 03_loops/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Print every number from 1 to 100, but "Fizz" for multiples of 3, "Buzz" for 5 and "FizzBuzz" for both.
2. Print a hollow square of `*` with side n.
3. Count how many times each digit appears in 2^100 (use BigInt and `for...of` over its string).
