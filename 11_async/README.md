# 11. Asynchronous JavaScript

JavaScript runs on one thread with an event loop. Slow work (timers, network, disk) is started, and your code continues; a callback, promise or `await` picks up the result later.

Use `async`/`await` for readable sequential code. When tasks do not depend on each other, start them together and `await Promise.all([...])`, otherwise you wait for each in turn. `Promise.allSettled` collects every outcome, `race` takes the first to finish and `any` the first to succeed.

`AbortController` cancels work, `AbortSignal.timeout(ms)` gives a signal that aborts by itself, and `for await` reads async iterables such as streams.

## Files

| File | Topic |
| --- | --- |
| [`01_callbacks_to_promises.js`](01_callbacks_to_promises.js) | From callbacks to promises |
| [`02_async_await.js`](02_async_await.js) | async / await |
| [`03_promise_combinators.js`](03_promise_combinators.js) | Promise.all, allSettled, race, any |
| [`04_event_loop.js`](04_event_loop.js) | The event loop: in what order does this print? |
| [`05_concurrency_limit.js`](05_concurrency_limit.js) | Run many async jobs with a concurrency limit |
| [`06_abort_and_streams.js`](06_abort_and_streams.js) | Cancelling work with AbortController, and async iteration |

## Run

```bash
node 11_async/01_callbacks_to_promises.js
for f in 11_async/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Fetch three URLs in parallel and print which finished first (use a local server from `12_modules_and_node/06_http_server.js`).
2. Write `sleepSort(numbers)` with timers and explain why it is a joke.
3. Add retries with exponential backoff to `mapLimit` (then compare with `projects/task-queue`).
