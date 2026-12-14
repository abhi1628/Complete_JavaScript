// try, catch, finally
//
// Run: node 10_error_handling/01_try_catch.js

export function safeDivide(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') throw new TypeError('both arguments must be numbers');
  if (b === 0) throw new RangeError('division by zero');
  return a / b;
}

if (import.meta.main) {
  for (const [a, b] of [[10, 2], [1, 0], ['1', 2]]) {
    try {
      console.log(`${a} / ${b} =`, safeDivide(a, b));
    } catch (err) {
      console.log(`${err.name}: ${err.message}`);
    } finally {
      console.log('  (finally always runs)');
    }
  }

  // Wrap a low-level error and keep the original as the cause
  try {
    try {
      JSON.parse('{bad json');
    } catch (err) {
      throw new Error('could not load settings', { cause: err });
    }
  } catch (err) {
    console.log(err.message, '<- caused by', err.cause.name);
  }
}
