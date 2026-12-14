# Task queue

An async job queue for when `Promise.all` is not enough: thousands of jobs, a server that rate-limits you, requests that sometimes fail or hang.

```js
import { TaskQueue } from './queue.js';

const queue = new TaskQueue({ concurrency: 4, retries: 3, timeout: 5000 });
queue.on('retry', ({ name, attempt, wait }) => console.log(`${name}: retry ${attempt} in ${wait} ms`));

const pages = await Promise.all(
  urls.map((url) => queue.add((signal) => fetch(url, { signal }).then((r) => r.text()), { name: url })),
);
```

## Features

| Option or method | |
| --- | --- |
| `concurrency` | at most this many jobs run at once |
| `retries`, `shouldRetry(err, attempt)` | retry failed jobs, optionally only for some errors |
| `backoff: {base, factor, max, jitter}` | wait `base * factor^(attempt-1)` ms, capped at `max`, with full jitter by default |
| `timeout` | per-attempt time limit; the job's `AbortSignal` is aborted with a `TimeoutError` |
| `add(fn, {priority, signal, name})` | higher priority runs first; aborting `signal` removes a waiting job |
| `pause()`, `resume()`, `clear()`, `onIdle()` | flow control |
| events `add start success retry failure idle` | for logging and progress bars |
| `stats` | counts of added, succeeded, failed, retried and cancelled jobs |

Every job function receives `(signal, { attempt })`. Pass the signal to `fetch` or any API that accepts one, so a timed-out attempt really stops.

## Demo

`demo.js` simulates 12 downloads from a flaky server (30% errors, some requests hang). The output is the same on every run because the demo uses a seeded random generator:

```text
$ node projects/task-queue/demo.js
  251 ms  retry  file-01.csv #1: file-01.csv timed out after 250 ms, waiting 26 ms
  252 ms  retry  file-02.csv #1: file-02.csv timed out after 250 ms, waiting 10 ms
  295 ms  retry  file-06.csv #1: 503 from server, waiting 49 ms
  ...
results:
  ok    file-01.csv (23 kB, attempt 2)
  ...
stats: { added: 12, succeeded: 12, failed: 0, retried: 6, cancelled: 0 }
```

## Why jitter?

If 100 clients fail at the same moment and all retry after exactly 200 ms, they hit the server together again. Full jitter picks a random wait between 0 and the backoff value, which spreads the retries out.

## Ideas for extending it

- Add a rate limit (at most N starts per second) next to the concurrency limit.
- Persist pending jobs to disk so they survive a restart.
- Show a live progress bar in the terminal using the events.
