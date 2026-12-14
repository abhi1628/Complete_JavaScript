# 14. Modern JavaScript, ES2020 to ES2026

A tour of what was added to the language each year, with runnable examples. Each file has a `Requires: Node N+` line; the test runner skips files your Node version cannot run.

| File | Needs | Highlights |
| --- | --- | --- |
| `01_es2020_es2022.js` | Node 22 | `??`, `?.`, BigInt, `at()`, `Object.hasOwn`, class fields and `#private`, static blocks, Error cause |
| `02_es2023_es2024.js` | Node 22 | `toSorted`/`with`, `findLast`, `Object.groupBy`, `Promise.withResolvers`, `Array.fromAsync`, RegExp `v` flag |
| `03_es2025.js` | Node 24 | Set methods, iterator helpers, `Promise.try`, `RegExp.escape`, JSON modules, `Float16Array` |
| `04_es2026.js` | Node 26 | `Error.isError`, `Uint8Array` base64/hex, `Iterator.concat`, Temporal dates and time zones |

`Math.sumPrecise` is part of ES2026 but V8 has not shipped it yet, so the example checks for it first.

## Files

| File | Topic |
| --- | --- |
| [`01_es2020_es2022.js`](01_es2020_es2022.js) | ES2020 to ES2022 highlights |
| [`02_es2023_es2024.js`](02_es2023_es2024.js) | ES2023 and ES2024 highlights |
| [`03_es2025.js`](03_es2025.js) | ES2025 highlights |
| [`04_es2026.js`](04_es2026.js) | ES2026 highlights that Node 26 ships |

## Run

```bash
node 14_modern_js/01_es2020_es2022.js
for f in 14_modern_js/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Rewrite an older lesson using `Object.groupBy` and `toSorted`.
2. Use Temporal to print how many days are left until your next birthday.
3. Use `Promise.withResolvers` to build a one-shot event that several callers can await.
