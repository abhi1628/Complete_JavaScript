// Variables and types
// let and const are block scoped; var is function scoped and hoisted, so new
// code should not use it. typeof tells you the runtime type of a value.
//
// Run: node 01_basics/01_variables_and_types.js

import { inspect } from 'node:util';

export function describe(value) {
  if (value === null) return 'null'; // typeof null is 'object', a historical bug
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

if (import.meta.main) {
  const name = 'Ada'; // cannot be reassigned
  let age = 36; // can be reassigned
  age += 1;

  const samples = [42, 3.14, 'text', true, null, undefined, 10n, Symbol('id'), [1, 2], { a: 1 }, () => 1];
  for (const value of samples) {
    console.log(inspect(value).padEnd(14), '->', describe(value));
  }

  console.log(`${name} is ${age}`);

  // const freezes the binding, not the value
  const list = [1, 2];
  list.push(3);
  console.log('const array can still change:', list);

  // Number limits
  console.log('MAX_SAFE_INTEGER:', Number.MAX_SAFE_INTEGER);
  console.log('0.1 + 0.2 =', 0.1 + 0.2, '(binary floating point)');
  console.log('2n ** 64n =', 2n ** 64n, '(BigInt is exact)');
}
