// The iteration protocol
// An object is iterable when it has a [Symbol.iterator]() method that
// returns an iterator: an object with next() returning { value, done }.
// for...of, spread and destructuring all use this protocol.
//
// Run: node 13_iterators_generators/01_iterators.js

export class Range {
  constructor(start, end, step = 1) {
    Object.assign(this, { start, end, step });
  }
  [Symbol.iterator]() {
    let current = this.start;
    const { end, step } = this;
    return {
      next: () => {
        if (current >= end) return { value: undefined, done: true };
        const value = current;
        current += step;
        return { value, done: false };
      },
    };
  }
}

if (import.meta.main) {
  const r = new Range(0, 10, 3);
  for (const n of r) console.log('for...of', n);
  console.log('spread:', [...r]);
  const [first, second] = r;
  console.log('destructured:', first, second);

  const it = ['a', 'b'][Symbol.iterator]();
  console.log(it.next(), it.next(), it.next());
}
