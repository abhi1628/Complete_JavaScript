# 12. Modules and Node.js

This repository uses ES modules (`import`/`export`) throughout, set by `"type": "module"` in `package.json`. Relative imports need the `.js` extension.

Node's built-in modules are imported with the `node:` prefix: `node:fs/promises` for files, `node:path` for paths, `node:events` for EventEmitter, `node:stream` for streams, `node:http` for servers and `node:util` for `parseArgs` and `promisify`. `fetch` is built in.

Each lesson runs its demo inside `if (import.meta.main)`, which is true only when the file is run directly (Node 22.18+). Importing the file from a test or another module just loads its functions.

## Files

| File | Topic |
| --- | --- |
| [`01_modules.js`](01_modules.js) | ES modules: import and export |
| [`02_file_system.js`](02_file_system.js) | Reading and writing files with node:fs/promises |
| [`03_process_and_cli_args.js`](03_process_and_cli_args.js) | Command line arguments with node:util parseArgs |
| [`04_events.js`](04_events.js) | EventEmitter |
| [`05_streams.js`](05_streams.js) | Streams and pipeline |
| [`06_http_server.js`](06_http_server.js) | A minimal HTTP server with node:http, and a request with fetch |

## Run

```bash
node 12_modules_and_node/01_modules.js
for f in 12_modules_and_node/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Write a CLI that counts lines, words and characters in a file, like `wc`.
2. Stream a large file through a Transform that numbers each line.
3. Add a `/time` route to the HTTP server that returns the current ISO time.
