// Run many async jobs with a concurrency limit
// Promise.all starts everything at once. When jobs hit a server or disk,
// you usually want at most N in flight.
//
// Run: node 11_async/05_concurrency_limit.js

export async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

if (import.meta.main) {
  let active = 0;
  let peak = 0;
  const job = async (n) => {
    active++;
    peak = Math.max(peak, active);
    await new Promise((r) => setTimeout(r, 10 + (n % 3) * 10));
    active--;
    return n * n;
  };
  const out = await mapLimit([1, 2, 3, 4, 5, 6, 7, 8], 3, job);
  console.log('results:', out.join(' '), '| peak concurrency:', peak);
}
