// Cancelling work with AbortController, and async iteration
//
// Run: node 11_async/06_abort_and_streams.js

import { setTimeout as delay, setInterval as every } from 'node:timers/promises';

export async function countTicks(signal) {
  let ticks = 0;
  try {
    for await (const _ of every(10, null, { signal })) ticks++; // eslint-disable-line no-unused-vars
  } catch (err) {
    if (err.name !== 'AbortError') throw err;
  }
  return ticks;
}

export async function* readLines(text, ms = 5) {
  for (const line of text.split('\n')) {
    await delay(ms);
    yield line;
  }
}

if (import.meta.main) {
  const ticks = await countTicks(AbortSignal.timeout(55));
  console.log('ticks before abort: about', Math.round(ticks / 5) * 5);

  const controller = new AbortController();
  const pending = delay(1000, 'never', { signal: controller.signal });
  controller.abort();
  await pending.catch((err) => console.log('aborted delay:', err.name));

  for await (const line of readLines('first\nsecond\nthird')) console.log('line:', line);
}
