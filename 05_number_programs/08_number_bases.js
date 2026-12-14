// Number bases and bitwise operators
//
// Run: node 05_number_programs/08_number_bases.js 42

export function toBinary(n) {
  if (n === 0) return '0';
  let bits = '';
  while (n > 0) {
    bits = (n % 2) + bits;
    n = Math.floor(n / 2);
  }
  return bits;
}

export function countSetBits(n) {
  let count = 0;
  while (n) {
    n &= n - 1; // clears the lowest set bit
    count++;
  }
  return count;
}

export const isPowerOfTwo = (n) => n > 0 && (n & (n - 1)) === 0;

if (import.meta.main) {
  const n = Number(process.argv[2] ?? 42);
  console.log(`${n} in binary (manual):  ${toBinary(n)}`);
  console.log(`${n} in binary (builtin): ${n.toString(2)}`);
  console.log(`${n} in hex: ${n.toString(16)}, octal: ${n.toString(8)}`);
  console.log(`parseInt('101010', 2) = ${parseInt('101010', 2)}`);
  console.log(`set bits in ${n}: ${countSetBits(n)}, power of two: ${isPowerOfTwo(n)}`);
  console.log(`0b1010 & 0b0110 = ${0b1010 & 0b0110}, | = ${0b1010 | 0b0110}, ^ = ${0b1010 ^ 0b0110}`);
}
