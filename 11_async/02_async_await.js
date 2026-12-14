// async / await
// await pauses the async function until the promise settles. Independent
// work should be started together and awaited with Promise.all.
//
// Run: node 11_async/02_async_await.js

export const sleep = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

export async function sequential() {
  const a = await sleep(50, 'a');
  const b = await sleep(50, 'b');
  return [a, b];
}

export async function parallel() {
  return Promise.all([sleep(50, 'a'), sleep(50, 'b')]);
}

async function timed(label, fn) {
  const start = performance.now();
  const result = await fn();
  console.log(`${label.padEnd(10)} ${JSON.stringify(result)} in ~${Math.round((performance.now() - start) / 50) * 50} ms`);
}

if (import.meta.main) {
  await timed('sequential', sequential); // top-level await works in ES modules
  await timed('parallel', parallel);

  try {
    await Promise.reject(new Error('boom'));
  } catch (err) {
    console.log('await + try/catch caught:', err.message);
  }
}
