// Factors and prime factorisation (original: factors.js)
// The original compared against the raw prompt() string. Pairs (i, n / i)
// up to sqrt(n) find every factor in O(sqrt n).
//
// Run: node 05_number_programs/03_factors.js 360

export function factors(n) {
  const small = [];
  const large = [];
  for (let i = 1; i * i <= n; i++) {
    if (n % i === 0) {
      small.push(i);
      if (i !== n / i) large.unshift(n / i);
    }
  }
  return [...small, ...large];
}

export function primeFactors(n) {
  const result = [];
  for (let p = 2; p * p <= n; p++) {
    while (n % p === 0) {
      result.push(p);
      n /= p;
    }
  }
  if (n > 1) result.push(n);
  return result;
}

if (import.meta.main) {
  const n = Number(process.argv[2] ?? 360);
  console.log(`factors of ${n}:`, factors(n).join(', '));
  console.log(`prime factors of ${n}:`, primeFactors(n).join(' x '));
}
