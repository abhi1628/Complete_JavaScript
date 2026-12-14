# Projects

Five complete programs that use what the lessons cover. Each has its own README, runs with plain Node.js (no dependencies), and has tests under `test/`.

| Project | What it shows |
| --- | --- |
| [expression-calculator](expression-calculator/) | Tokenizer, Pratt parser and evaluator with variables, functions and a REPL |
| [notes-api](notes-api/) | REST API on `node:http`: routing, validation, JSON file storage, tests with `fetch` |
| [markdown-to-html](markdown-to-html/) | Markdown converter with lists, tables, code blocks and safe HTML output, plus a CLI |
| [task-queue](task-queue/) | Async job queue with concurrency limits, priorities, retries, backoff, timeouts and cancellation |
| [expense-tracker](expense-tracker/) | Browser app in vanilla JS: forms, localStorage, canvas chart, CSV import and export |

Run every project test from the repository root:

```bash
npm run test:projects
```
