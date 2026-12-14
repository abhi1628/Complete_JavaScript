// Fibonacci series (original: fibonacci.js)
// Iterative list, a generator, and BigInt for large terms.
//
// Run: node 05_number_programs/04_fibonacci.js 12

export function fibonacci(count) {
  const terms = [];
  let [a, b] = [0, 1];
  for (let i = 0; i < count; i++) {
    terms.push(a);
    [a, b] = [b, a + b];
  }
  return terms;
}

export function* fibonacciGenerator() {
  let [a, b] = [0n, 1n];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}

export function nthFibonacci(n) {
  let i = 0;
  for (const value of fibonacciGenerator()) if (i++ === n) return value;
}

if (import.meta.main) {
  const count = Number(process.argv[2] ?? 12);
  console.log(`first ${count} terms:`, fibonacci(count).join(', '));
  console.log('F(100) =', nthFibonacci(100), '(needs BigInt; Number loses precision)');
}
