#!/usr/bin/env node
// Simulates downloading 12 files from a flaky server: random latency,
// a 30% failure rate and an occasional hang. The queue keeps 3 in flight,
// retries failures with backoff and times out hung requests.
//
//   node projects/task-queue/demo.js [--seed 7]

import { parseArgs } from 'node:util';
import { TaskQueue } from './queue.js';

const { values } = parseArgs({ options: { seed: { type: 'string', default: '7' } } });

// Small seeded random generator so every run of the demo prints the same story
function mulberry32(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = mulberry32(Number(values.seed));

function flakyDownload(file) {
  return (signal, { attempt }) =>
    new Promise((resolve, reject) => {
      const roll = random();
      const hang = roll < 0.08;
      const ms = hang ? 10_000 : 20 + Math.round(random() * 80);
      const timer = setTimeout(() => {
        if (roll < 0.3) reject(new Error(`503 from server`));
        else resolve(`${file} (${Math.round(10 + random() * 90)} kB, attempt ${attempt})`);
      }, ms);
      signal.addEventListener('abort', () => {
        clearTimeout(timer);
        reject(signal.reason);
      });
    });
}

const queue = new TaskQueue({
  concurrency: 3,
  retries: 3,
  timeout: 250,
  backoff: { base: 50, factor: 2, max: 400, jitter: true },
  random,
});

const t0 = performance.now();
const stamp = () => `${String(Math.round(performance.now() - t0)).padStart(5)} ms`;
queue.on('retry', ({ name, attempt, error, wait }) => console.log(`${stamp()}  retry  ${name} #${attempt}: ${error.message}, waiting ${wait} ms`));
queue.on('failure', ({ name, error }) => console.log(`${stamp()}  FAIL   ${name}: ${error.message}`));

const files = Array.from({ length: 12 }, (_, i) => `file-${String(i + 1).padStart(2, '0')}.csv`);
const results = await Promise.allSettled(
  files.map((f, i) => queue.add(flakyDownload(f), { name: f, priority: i < 2 ? 1 : 0 })),
);

console.log('\nresults:');
for (const r of results) console.log('  ' + (r.status === 'fulfilled' ? `ok    ${r.value}` : `error ${r.reason.message}`));
console.log('\nstats:', queue.stats);
