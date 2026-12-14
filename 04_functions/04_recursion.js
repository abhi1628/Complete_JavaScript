// Recursion
// Every recursive function needs a base case that stops it.
//
// Run: node 04_functions/04_recursion.js

export function factorial(n) {
  return n <= 1 ? 1n : BigInt(n) * factorial(n - 1);
}

export function power(base, exp) {
  if (exp === 0) return 1;
  const half = power(base, Math.floor(exp / 2)); // fast exponentiation
  return exp % 2 === 0 ? half * half : half * half * base;
}

export function flatten(value) {
  return Array.isArray(value) ? value.flatMap(flatten) : [value];
}

export function hanoi(n, from = 'A', to = 'C', via = 'B', moves = []) {
  if (n === 0) return moves;
  hanoi(n - 1, from, via, to, moves);
  moves.push(`${from} -> ${to}`);
  hanoi(n - 1, via, to, from, moves);
  return moves;
}

if (import.meta.main) {
  console.log('factorial(20) =', factorial(20));
  console.log('power(2, 30) =', power(2, 30));
  console.log('flatten =', flatten([1, [2, [3, [4]], 5]]));
  console.log('hanoi(3):', hanoi(3).join(', '));
}
