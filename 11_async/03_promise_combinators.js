// Promise.all, allSettled, race, any
//
// Run: node 11_async/03_promise_combinators.js

const task = (ms, value, fail = false) =>
  new Promise((resolve, reject) => setTimeout(() => (fail ? reject(new Error(value)) : resolve(value)), ms));

export function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`timed out after ${ms} ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

if (import.meta.main) {
  console.log('all:', await Promise.all([task(30, 'a'), task(10, 'b')]));

  try {
    await Promise.all([task(30, 'a'), task(10, 'b failed', true)]);
  } catch (err) {
    console.log('all rejects on the first failure:', err.message);
  }

  const settled = await Promise.allSettled([task(10, 'ok'), task(20, 'bad', true)]);
  console.log('allSettled:', settled.map((r) => (r.status === 'fulfilled' ? r.value : `rejected: ${r.reason.message}`)));

  console.log('race:', await Promise.race([task(30, 'slow'), task(10, 'fast')]));
  console.log('any:', await Promise.any([task(10, 'x', true), task(20, 'first success')]));

  try {
    await withTimeout(task(200, 'too slow'), 50);
  } catch (err) {
    console.log('withTimeout:', err.message);
  }
}
