# Complete JavaScript

[![CI](https://github.com/abhi1628/Complete_JavaScript/actions/workflows/ci.yml/badge.svg)](https://github.com/abhi1628/Complete_JavaScript/actions/workflows/ci.yml)
![Node](https://img.shields.io/badge/node-22.18%2B-339933)
![License](https://img.shields.io/badge/license-MIT-blue)

JavaScript from the first programs to the 2026 edition of the language, as small runnable files grouped by topic, followed by five complete projects. Everything runs on plain Node.js with no dependencies, and every file is covered by tests that CI runs on Node 22, 24 and 26.

This repository started as a set of beginner programs written for the browser console (Armstrong numbers, primes, palindromes, array basics). Those programs are still here, rewritten for Node, with their bugs fixed and tests added; [CHANGES.md](CHANGES.md) maps each old file to its new place.

## Quick start

```bash
git clone https://github.com/abhi1628/Complete_JavaScript.git
cd Complete_JavaScript

node 05_number_programs/02_prime.js 97     # run any lesson
node 05_number_programs/02_prime.js 4 91   # most lessons take arguments
npm test                                   # 221 tests, about 4 seconds
```

`npm install` is only needed for linting (`npm run lint`); the lessons, projects and tests use nothing outside Node itself.

## Lessons

| Folder | Covers | Files |
| --- | --- | ---: |
| [01_basics](01_basics/) | variables, types, operators, strings, type conversion | 6 |
| [02_control_flow](02_control_flow/) | if/else, switch, truthiness, edge cases | 5 |
| [03_loops](03_loops/) | for, while, do...while, for...of vs for...in, nested loops | 5 |
| [04_functions](04_functions/) | arrows, parameters, closures, recursion, higher-order functions | 5 |
| [05_number_programs](05_number_programs/) | Armstrong, primes and sieve, factors, Fibonacci, factorial, GCD/LCM, digits, bases | 8 |
| [06_strings](06_strings/) | palindromes, string methods, Unicode, regular expressions, ciphers | 5 |
| [07_arrays](07_arrays/) | mutating vs copying methods, map/filter/reduce, sorting, shallow vs deep copy | 6 |
| [08_objects](08_objects/) | objects, destructuring, Map and Set, JSON, getters and freezing | 5 |
| [09_classes](09_classes/) | classes, private fields, inheritance, prototypes, composition | 4 |
| [10_error_handling](10_error_handling/) | try/catch/finally, custom errors, AggregateError, result objects | 3 |
| [11_async](11_async/) | callbacks, promises, async/await, combinators, the event loop, AbortController | 6 |
| [12_modules_and_node](12_modules_and_node/) | ES modules, files, CLI arguments, events, streams, HTTP | 6 |
| [13_iterators_generators](13_iterators_generators/) | the iteration protocol, generators, iterator helpers | 3 |
| [14_modern_js](14_modern_js/) | what ES2020 through ES2026 added, including Temporal | 4 |
| [15_browser_dom](15_browser_dom/) | DOM, events, forms, fetch, localStorage, canvas | 5 |
| [16_data_structures_algorithms](16_data_structures_algorithms/) | stack, queue, linked list, search, sorting, graphs, dynamic programming, LRU cache | 7 |
| [17_testing_and_debugging](17_testing_and_debugging/) | node:test, mocks, fake timers, debugging tools | 2 |

Each folder has a README with the key ideas, a table of its files and a few exercises.

## Projects

| Project | What it shows |
| --- | --- |
| [Expression calculator](projects/expression-calculator/) | tokenizer, Pratt parser and evaluator with variables, functions and a REPL |
| [Notes API](projects/notes-api/) | REST API on `node:http` with routing, validation, JSON file storage and HTTP tests |
| [Markdown to HTML](projects/markdown-to-html/) | converter with nested lists, tables, code blocks and XSS-safe output, plus a CLI |
| [Task queue](projects/task-queue/) | async jobs with concurrency limits, priorities, retries with backoff, timeouts and cancellation |
| [Expense tracker](projects/expense-tracker/) | browser app in vanilla JS with localStorage, a canvas chart and CSV import/export |

![Expense tracker](docs/images/expense-tracker.png)

## How the lessons are written

Every lesson is an ES module that exports its functions and runs a demo only when executed directly:

```js
export function isPrime(n) {
  // ...
}

if (import.meta.main) {
  console.log(isPrime(97));
}
```

So `node 05_number_programs/02_prime.js` prints the demo, while `tests/topics.test.js` and the browser page in `15_browser_dom/05_number_programs.html` import the same file and use only the functions. The original programs read input with `prompt()`; the new versions take command line arguments and fall back to sensible defaults, so every file runs without typing anything.

Files that need a newer Node than 22 say so in a `Requires: Node N+` comment, and the test runner skips them on older versions.

## Tests and linting

```bash
npm test                 # every *.test.js: lessons, projects and topic unit tests
npm run test:projects    # only the projects
npm install && npm run lint
```

- `tests/run-scripts.test.js` runs every lesson and fails if one crashes or prints nothing.
- `tests/topics.test.js` checks the exported functions, including the cases the original programs got wrong.
- Each project has its own `test/` folder.

## Requirements

Node.js 22.18 or newer (for `import.meta.main`). Node 24 or 26 is recommended; `14_modern_js/03_es2025.js` needs 24 and `04_es2026.js` needs 26. The browser lessons and the expense tracker work in any current browser, served over HTTP (`npx serve .` from the repository root).

## License

[MIT](LICENSE)
