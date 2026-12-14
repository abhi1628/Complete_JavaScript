// The event loop: in what order does this print?
// Synchronous code runs first, then microtasks (promise callbacks,
// queueMicrotask, process.nextTick), then macrotasks (timers, I/O).
//
// Two Node details show up here. In CommonJS, process.nextTick runs before
// promise callbacks; in an ES module the top-level code is itself running
// inside a microtask, so the promise callbacks queued here go first. And
// setTimeout(0) versus setImmediate from the main module can come out in
// either order, depending on how quickly the loop starts.
//
// Run: node 11_async/04_event_loop.js

if (import.meta.main) {
  const order = [];
  setTimeout(() => order.push('setTimeout'), 0);
  setImmediate(() => order.push('setImmediate'));
  Promise.resolve().then(() => order.push('promise.then'));
  queueMicrotask(() => order.push('queueMicrotask'));
  process.nextTick(() => order.push('process.nextTick'));
  order.push('synchronous');

  setTimeout(() => {
    order.forEach((step, i) => console.log(`${i + 1}. ${step}`));
  }, 20);
}
