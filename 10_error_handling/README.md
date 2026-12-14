# 10. Error handling

Throw `Error` objects (or subclasses), never strings, so you get a stack trace. Use `finally` for cleanup that must always run. When you catch an error and throw a new one, pass `{ cause: err }` so the original is not lost.

Custom error classes let callers handle failures by type with `instanceof`. `AggregateError` reports several problems at once, which suits form validation.

For expected failures such as bad user input, returning a result object (`{ ok, value }` or `{ ok, error }`) can be simpler than exceptions.

## Files

| File | Topic |
| --- | --- |
| [`01_try_catch.js`](01_try_catch.js) | try, catch, finally |
| [`02_custom_errors.js`](02_custom_errors.js) | Custom error classes |
| [`03_result_pattern.js`](03_result_pattern.js) | Returning results instead of throwing |

## Run

```bash
node 10_error_handling/01_try_catch.js
for f in 10_error_handling/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Write `retry(fn, times)` that calls `fn` until it succeeds or the attempts run out, then throws the last error.
2. Add a `HttpError` with a `status` field and handle 404 and 500 differently.
3. Make `parseAge` also reject ages with decimals in the text, like "30.0".
