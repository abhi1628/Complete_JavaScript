// Generators
// function* returns an iterator. Each yield pauses the function until the
// next value is requested, so infinite sequences are fine.
//
// Run: node 13_iterators_generators/02_generators.js

export function* naturals(start = 1) {
  for (let n = start; ; n++) yield n;
}

export function* take(iterable, count) {
  if (count <= 0) return;
  for (const value of iterable) {
    yield value;
    if (--count <= 0) return;
  }
}

export function* chunk(iterable, size) {
  let batch = [];
  for (const value of iterable) {
    batch.push(value);
    if (batch.length === size) {
      yield batch;
      batch = [];
    }
  }
  if (batch.length) yield batch;
}

export function* idGenerator(prefix) {
  let n = 0;
  while (true) {
    const reset = yield `${prefix}-${++n}`;
    if (reset) n = 0; // a value passed to next() arrives here
  }
}

if (import.meta.main) {
  console.log('first five naturals:', [...take(naturals(), 5)]);
  console.log('chunks of 3:', [...chunk(take(naturals(), 8), 3)]);

  const ids = idGenerator('order');
  console.log(ids.next().value, ids.next().value, ids.next(true).value);

  function* tree(node) {
    yield node.name;
    for (const child of node.children ?? []) yield* tree(child); // delegate
  }
  const org = { name: 'CEO', children: [{ name: 'CTO', children: [{ name: 'Dev' }] }, { name: 'CFO' }] };
  console.log('tree walk:', [...tree(org)].join(' > '));
}
