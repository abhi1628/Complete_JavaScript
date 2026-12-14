# 05. Number programs

These are the classic exercises from the original repository, rewritten as functions with tests. Three real bugs were fixed on the way:

- **Prime check** started trial division at 3, so every even number above 2 was reported prime. It now handles 2 separately and only tests odd divisors up to the square root.
- **Sum of digits** printed a variable that was never set, so the message always read "the number0".
- **Digital root** (`sod_single.js`) returned 9 for 0.

The LCM program counted upward one step at a time, which takes about 10^12 steps for two large primes. It now uses `lcm(a, b) = a / gcd(a, b) * b` with Euclid's algorithm. Factorial uses `BigInt`, because `Number` is exact only up to 2^53 (about 18!).

## Files

| File | Topic | From the original repo |
| --- | --- | --- |
| [`01_armstrong.js`](01_armstrong.js) | Armstrong numbers | `Armstrong_3_digit.js`, `Armstrong_n_digit.js` |
| [`02_prime.js`](02_prime.js) | Prime numbers | `check_prime.js` |
| [`03_factors.js`](03_factors.js) | Factors and prime factorisation | `factors.js` |
| [`04_fibonacci.js`](04_fibonacci.js) | Fibonacci series | `fibonacci.js` |
| [`05_factorial.js`](05_factorial.js) | Factorial | `factorial.js` |
| [`06_gcd_lcm.js`](06_gcd_lcm.js) | GCD and LCM | `lcm.js` |
| [`07_digits.js`](07_digits.js) | Digit programs | `reverse_digits.js`, `sum_of_digits.js`, `sod_single.js` |
| [`08_number_bases.js`](08_number_bases.js) | Number bases and bitwise operators |  |

## Run

```bash
node 05_number_programs/01_armstrong.js
for f in 05_number_programs/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Find all perfect numbers below 10,000 (a number equal to the sum of its proper factors).
2. Write `isHappyNumber(n)` (repeatedly sum the squares of the digits; happy numbers reach 1).
3. Convert numbers to Roman numerals and back.
