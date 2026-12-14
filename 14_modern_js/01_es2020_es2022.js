// ES2020 to ES2022 highlights
// ?? and ?., BigInt, Promise.allSettled, globalThis, String.replaceAll,
// logical assignment, numeric separators, at(), Object.hasOwn, class fields,
// top-level await, Error cause.
// Requires: Node 22+
//
// Run: node 14_modern_js/01_es2020_es2022.js

if (import.meta.main) {
  const budget = 1_000_000; // numeric separators
  console.log('budget:', budget);
  const zero = 0;
  const nothing = null;
  console.log('?? keeps 0:', zero ?? 'default', ' ?. on null:', nothing?.x);
  console.log('BigInt:', 2n ** 70n);
  console.log('globalThis is global:', globalThis === global);
  console.log('replaceAll:', 'a.b.c'.replaceAll('.', '/'));
  console.log('at(-1):', [1, 2, 3].at(-1));
  console.log('Object.hasOwn:', Object.hasOwn({ k: 1 }, 'k'));
  class Counter {
    count = 0;
    static created = 0;
    #secret = 'hidden';
    static {
      Counter.created = -1; // static initialisation block
    }
    hasSecret(o) {
      return #secret in o; // ergonomic brand check
    }
  }
  const c = new Counter();
  console.log('class fields:', c.count, Counter.created, c.hasSecret(c), c.hasSecret({}));
  console.log('Error cause:', new Error('outer', { cause: 'inner' }).cause);
  const text = 'cat bat';
  console.log('regex /d indices:', /bat/d.exec(text).indices[0]);
}
