// TaskQueue: run async jobs with a concurrency limit, priorities, retries
// with exponential backoff and jitter, per-attempt timeouts, cancellation,
// and events for monitoring.
//
//   const queue = new TaskQueue({ concurrency: 4, retries: 3 });
//   const result = await queue.add((signal) => fetch(url, { signal }));
//   await queue.onIdle();

import { EventEmitter } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';

export class TimeoutError extends Error {
  name = 'TimeoutError';
}

export class TaskQueue extends EventEmitter {
  #pending = []; // sorted by priority (high first), then insertion order
  #running = 0;
  #seq = 0;
  #paused = false;
  #idleWaiters = [];
  stats = { added: 0, succeeded: 0, failed: 0, retried: 0, cancelled: 0 };

  constructor({
    concurrency = 4,
    retries = 0,
    timeout = 0,
    backoff = { base: 100, factor: 2, max: 10_000, jitter: true },
    shouldRetry = () => true,
    random = Math.random,
  } = {}) {
    super();
    if (!Number.isInteger(concurrency) || concurrency < 1) throw new RangeError('concurrency must be a positive integer');
    Object.assign(this, { concurrency, retries, timeout, backoff, shouldRetry, random });
  }

  get size() {
    return this.#pending.length;
  }

  get running() {
    return this.#running;
  }

  // Delay before retry attempt n (1-based): base * factor^(n-1), capped, with full jitter.
  backoffDelay(attempt) {
    const { base, factor, max, jitter } = this.backoff;
    const raw = Math.min(max, base * factor ** (attempt - 1));
    return jitter ? Math.round(raw * this.random()) : raw;
  }

  add(fn, { priority = 0, retries = this.retries, timeout = this.timeout, signal, name } = {}) {
    const task = { id: ++this.#seq, name: name ?? `task-${this.#seq}`, fn, priority, retries, timeout, signal };
    this.stats.added++;
    const promise = new Promise((resolve, reject) => Object.assign(task, { resolve, reject }));

    if (signal?.aborted) {
      this.stats.cancelled++;
      task.reject(signal.reason);
      return promise;
    }
    signal?.addEventListener(
      'abort',
      () => {
        const index = this.#pending.indexOf(task);
        if (index !== -1) {
          this.#pending.splice(index, 1);
          this.stats.cancelled++;
          task.reject(signal.reason);
          this.#checkIdle();
        }
      },
      { once: true },
    );

    const at = this.#pending.findIndex((t) => t.priority < priority);
    this.#pending.splice(at === -1 ? this.#pending.length : at, 0, task);
    this.emit('add', { id: task.id, name: task.name });
    this.#drain();
    return promise;
  }

  addAll(fns, options) {
    return Promise.all(fns.map((fn) => this.add(fn, options)));
  }

  pause() {
    this.#paused = true;
  }

  resume() {
    this.#paused = false;
    this.#drain();
  }

  clear() {
    const cleared = this.#pending.splice(0);
    for (const t of cleared) t.reject(new Error('queue cleared'));
    this.stats.cancelled += cleared.length;
    this.#checkIdle();
    return cleared.length;
  }

  onIdle() {
    if (this.#running === 0 && this.#pending.length === 0) return Promise.resolve();
    return new Promise((resolve) => this.#idleWaiters.push(resolve));
  }

  #checkIdle() {
    if (this.#running === 0 && this.#pending.length === 0) {
      this.emit('idle');
      for (const resolve of this.#idleWaiters.splice(0)) resolve();
    }
  }

  #drain() {
    while (!this.#paused && this.#running < this.concurrency && this.#pending.length) {
      const task = this.#pending.shift();
      this.#running++;
      this.#run(task).finally(() => {
        this.#running--;
        this.#drain();
        this.#checkIdle();
      });
    }
  }

  async #attempt(task, attempt) {
    const controller = new AbortController();
    const signals = [controller.signal, task.signal].filter(Boolean);
    const signal = signals.length > 1 ? AbortSignal.any(signals) : signals[0];
    let timer;
    const work = Promise.resolve().then(() => task.fn(signal, { attempt }));
    if (!task.timeout) return work;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => {
        const err = new TimeoutError(`${task.name} timed out after ${task.timeout} ms`);
        controller.abort(err);
        reject(err);
      }, task.timeout);
    });
    try {
      return await Promise.race([work, timeout]);
    } finally {
      clearTimeout(timer);
    }
  }

  async #run(task) {
    this.emit('start', { id: task.id, name: task.name });
    const started = performance.now();
    for (let attempt = 1; ; attempt++) {
      try {
        const value = await this.#attempt(task, attempt);
        this.stats.succeeded++;
        this.emit('success', { id: task.id, name: task.name, attempt, ms: performance.now() - started });
        task.resolve(value);
        return;
      } catch (error) {
        const aborted = task.signal?.aborted;
        const canRetry = !aborted && attempt <= task.retries && this.shouldRetry(error, attempt);
        if (!canRetry) {
          if (aborted) this.stats.cancelled++;
          else this.stats.failed++;
          this.emit('failure', { id: task.id, name: task.name, attempt, error });
          task.reject(error);
          return;
        }
        const wait = this.backoffDelay(attempt);
        this.stats.retried++;
        this.emit('retry', { id: task.id, name: task.name, attempt, error, wait });
        await delay(wait);
      }
    }
  }
}
