import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';
import { TaskQueue, TimeoutError } from '../queue.js';

const noBackoff = { base: 0, factor: 1, max: 0, jitter: false };

describe('TaskQueue', () => {
  it('never runs more than `concurrency` tasks at once', async () => {
    const q = new TaskQueue({ concurrency: 3 });
    let active = 0;
    let peak = 0;
    const job = async (i) => {
      active++;
      peak = Math.max(peak, active);
      await delay(5 + (i % 4));
      active--;
      return i * 2;
    };
    const results = await q.addAll(Array.from({ length: 20 }, (_, i) => () => job(i)));
    assert.equal(peak, 3);
    assert.deepEqual(results, Array.from({ length: 20 }, (_, i) => i * 2));
  });

  it('runs higher priority tasks first', async () => {
    const q = new TaskQueue({ concurrency: 1 });
    q.pause();
    const order = [];
    const make = (label) => () => order.push(label);
    const all = [q.add(make('low')), q.add(make('high'), { priority: 5 }), q.add(make('mid'), { priority: 1 }), q.add(make('low2'))];
    q.resume();
    await Promise.all(all);
    assert.deepEqual(order, ['high', 'mid', 'low', 'low2']);
  });

  it('retries until success and reports attempts', async () => {
    const q = new TaskQueue({ retries: 3, backoff: noBackoff });
    const retries = [];
    q.on('retry', (e) => retries.push(e.attempt));
    let calls = 0;
    const value = await q.add(async (signal, { attempt }) => {
      calls++;
      if (attempt < 3) throw new Error('flaky');
      return 'ok';
    });
    assert.equal(value, 'ok');
    assert.equal(calls, 3);
    assert.deepEqual(retries, [1, 2]);
    assert.equal(q.stats.retried, 2);
  });

  it('gives up after the retry limit', async () => {
    const q = new TaskQueue({ retries: 2, backoff: noBackoff });
    let calls = 0;
    await assert.rejects(
      q.add(() => {
        calls++;
        throw new Error('always');
      }),
      /always/,
    );
    assert.equal(calls, 3);
    assert.equal(q.stats.failed, 1);
  });

  it('does not retry when shouldRetry says no', async () => {
    const q = new TaskQueue({ retries: 5, backoff: noBackoff, shouldRetry: (err) => err.status !== 404 });
    let calls = 0;
    await assert.rejects(
      q.add(() => {
        calls++;
        throw Object.assign(new Error('not found'), { status: 404 });
      }),
    );
    assert.equal(calls, 1);
  });

  it('times out slow attempts and aborts their signal', async () => {
    const q = new TaskQueue({ timeout: 20 });
    let abortedWith;
    await assert.rejects(
      q.add(
        (signal) =>
          new Promise((resolve) => {
            const t = setTimeout(resolve, 1000);
            signal.addEventListener('abort', () => {
              abortedWith = signal.reason;
              clearTimeout(t);
            });
          }),
      ),
      TimeoutError,
    );
    assert.ok(abortedWith instanceof TimeoutError);
  });

  it('cancels queued tasks with an AbortSignal', async () => {
    const q = new TaskQueue({ concurrency: 1 });
    const blocker = q.add(() => delay(20));
    const controller = new AbortController();
    let ran = false;
    const cancelled = q.add(() => (ran = true), { signal: controller.signal });
    controller.abort(new Error('user cancelled'));
    await assert.rejects(cancelled, /user cancelled/);
    await blocker;
    await q.onIdle();
    assert.equal(ran, false);
    assert.equal(q.stats.cancelled, 1);
  });

  it('computes capped exponential backoff', () => {
    const q = new TaskQueue({ backoff: { base: 100, factor: 2, max: 500, jitter: false } });
    assert.deepEqual([1, 2, 3, 4, 5].map((n) => q.backoffDelay(n)), [100, 200, 400, 500, 500]);
    const jittered = new TaskQueue({ backoff: { base: 100, factor: 2, max: 500, jitter: true }, random: () => 0.5 });
    assert.equal(jittered.backoffDelay(3), 200);
  });

  it('resolves onIdle when everything is done, and clear() rejects pending work', async () => {
    const q = new TaskQueue({ concurrency: 1 });
    q.pause();
    const a = q.add(() => 1);
    const b = q.add(() => 2);
    assert.equal(q.size, 2);
    assert.equal(q.clear(), 2);
    await assert.rejects(a, /queue cleared/);
    await assert.rejects(b, /queue cleared/);
    await q.onIdle();
    q.resume();
    assert.equal(await q.add(() => 3), 3);
    await q.onIdle();
    assert.equal(q.running, 0);
  });

  it('validates options', () => {
    assert.throws(() => new TaskQueue({ concurrency: 0 }), RangeError);
  });
});
