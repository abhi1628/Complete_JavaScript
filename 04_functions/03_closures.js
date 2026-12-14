// Closures
// A function remembers the variables in scope where it was created. That is
// how you get private state without classes.
//
// Run: node 04_functions/03_closures.js

export function makeCounter(start = 0) {
  let count = start;
  return {
    increment: () => ++count,
    decrement: () => --count,
    value: () => count,
  };
}

export function once(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}

if (import.meta.main) {
  const a = makeCounter();
  const b = makeCounter(100);
  a.increment();
  a.increment();
  b.decrement();
  console.log('a =', a.value(), ' b =', b.value(), '(independent state)');

  const init = once(() => {
    console.log('  initialising...');
    return 42;
  });
  console.log('first call', init(), ' second call', init());

  // Classic loop pitfall: var shares one binding, let creates one per iteration
  const withVar = [];
  for (var i = 0; i < 3; i++) withVar.push(() => i); // eslint-disable-line no-var
  const withLet = [];
  for (let j = 0; j < 3; j++) withLet.push(() => j);
  console.log('var:', withVar.map((f) => f()), ' let:', withLet.map((f) => f()));
}
