// Prime numbers (original: check_prime.js)
// Bug fixed: the original started trial division at 3, so every even number
// above 2 (4, 6, 8, ...) was reported as prime. Checking up to sqrt(n) is
// enough, and the sieve finds all primes below a limit at once.
//
// Run: node 05_number_programs/02_prime.js 97

export function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

export function smallestFactor(n) {
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return i;
  return n;
}

export function sieve(limit) {
  const composite = new Uint8Array(limit + 1);
  const primes = [];
  for (let i = 2; i <= limit; i++) {
    if (composite[i]) continue;
    primes.push(i);
    for (let j = i * i; j <= limit; j += i) composite[j] = 1;
  }
  return primes;
}

if (import.meta.main) {
  const inputs = process.argv.length > 2 ? process.argv.slice(2).map(Number) : [1, 2, 4, 91, 97];
  for (const n of inputs) {
    if (n < 2) console.log(`${n} is neither prime nor composite`);
    else if (isPrime(n)) console.log(`${n} is prime`);
    else console.log(`${n} is not prime (${smallestFactor(n)} x ${n / smallestFactor(n)})`);
  }
  console.log('primes below 50:', sieve(50).join(' '));
}
