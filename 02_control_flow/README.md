# 02. Control flow

`if`/`else if`/`else` picks one branch. Conditions are converted to booleans: `0`, `''`, `null`, `undefined`, `NaN` and `false` are falsy, everything else is truthy (including `'0'` and `[]`).

`switch` compares with `===`. Cases fall through to the next one unless you `return` or `break`, which is useful for grouping (`case 'Saturday': case 'Sunday':`). For mapping one value to another, a lookup object is often shorter than a `switch`.

Two original programs had edge-case bugs fixed here: zero was reported as negative, and `5, 5, 1` reported `1` as the largest.

## Files

| File | Topic | From the original repo |
| --- | --- | --- |
| [`01_even_odd.js`](01_even_odd.js) | Even or odd | `even_odd.js` |
| [`02_sign_of_number.js`](02_sign_of_number.js) | Positive, negative or zero | `pos_neg.js` |
| [`03_largest_of_three.js`](03_largest_of_three.js) | Largest of three numbers | `find_greater.js` |
| [`04_leap_year.js`](04_leap_year.js) | Leap year | `leap_year.js` |
| [`05_switch_grades.js`](05_switch_grades.js) | switch and lookup tables |  |

## Run

```bash
node 02_control_flow/01_even_odd.js
for f in 02_control_flow/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Write `classifyTriangle(a, b, c)` returning equilateral, isosceles, scalene or invalid.
2. Rewrite `grade()` without `switch`, using an array of `[minScore, letter]` pairs.
3. Write `daysInMonth(year, month)` using `isLeapYear`.
