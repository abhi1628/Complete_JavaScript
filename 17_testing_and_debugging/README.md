# 17. Testing and debugging

Node ships a test runner (`node:test`) and an assertion library (`node:assert/strict`), so this repository has no test framework dependency. `describe`/`it` group tests, `mock.fn()` records calls, and `mock.timers` lets you test code with long timeouts instantly.

```bash
node --test "17_testing_and_debugging/*.test.js"
npm test                      # every *.test.js in the repository
node --test --watch "**/*.test.js"
node --test --experimental-test-coverage "**/*.test.js"
```

For debugging, `console.table`, `console.time` and `util.inspect(value, { depth: null })` cover a lot. For breakpoints run `node --inspect-brk file.js` and open `chrome://inspect`, or use the VS Code debugger.

## Files

| File | Topic |
| --- | --- |
| [`01_node_test_runner.test.js`](01_node_test_runner.test.js) | Testing with the built-in node:test runner |
| [`02_debugging.js`](02_debugging.js) | Debugging tools |

## Run

```bash
node --test "17_testing_and_debugging/*.test.js"
node 17_testing_and_debugging/02_debugging.js
```

## Exercises

1. Write tests for `06_strings/04_regex.js` covering invalid dates like 2026-02-30 (and fix what they find).
2. Use `mock.method` to replace `Math.random` in a test.
3. Measure test coverage and add tests for the least covered lesson.
