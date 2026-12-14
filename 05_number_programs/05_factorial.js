// Factorial (original: factorial.js)
// Number is exact only up to 2^53, so 18! and above come out wrong.
// BigInt gives the exact answer.
//
// Run: node 05_number_programs/05_factorial.js 25

export function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new RangeError('factorial needs a non-negative integer');
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) result *= i;
  return result;
}

if (import.meta.main) {
  const n = Number(process.argv[2] ?? 25);
  let asNumber = 1;
  for (let i = 2; i <= n; i++) asNumber *= i;
  console.log(`${n}! as BigInt = ${factorial(n)}`);
  console.log(`${n}! as Number = ${asNumber}`);
}
