// Operators
// Arithmetic, comparison, logical and the newer nullish operators.
// Prefer === and !== : == converts types before comparing.
//
// Run: node 01_basics/02_operators.js

export function looseVsStrict(a, b) {
  return { loose: a == b, strict: a === b }; // eslint-disable-line eqeqeq
}

if (import.meta.main) {
  console.log('7 / 2 =', 7 / 2, ' 7 % 2 =', 7 % 2, ' 2 ** 10 =', 2 ** 10);
  console.log('Math.trunc(7 / 2) =', Math.trunc(7 / 2));

  const show = (v) => (typeof v === 'string' ? JSON.stringify(v) : String(v));
  for (const [a, b] of [[0, ''], [1, '1'], [null, undefined], [NaN, NaN]]) {
    console.log(`${show(a)} vs ${show(b)}`, looseVsStrict(a, b));
  }
  console.log('Number.isNaN(NaN):', Number.isNaN(NaN), ' Object.is(NaN, NaN):', Object.is(NaN, NaN));

  // || returns the first truthy value, ?? only skips null and undefined
  const count = 0;
  console.log('count || 10 =', count || 10, ' count ?? 10 =', count ?? 10);

  // Logical assignment
  const settings = { retries: 0 };
  settings.retries ||= 3; // 0 is falsy, so it is replaced
  settings.timeout ??= 1000; // only set when missing
  console.log(settings);

  // Optional chaining
  const user = { profile: null };
  console.log('user.profile?.email =', user.profile?.email);
}
