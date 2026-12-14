// Digit programs (originals: reverse_digits.js, sum_of_digits.js, sod_single.js)
// Bugs fixed: sum_of_digits.js printed `temp`, which was never set, so the
// message always said "the number0"; sod_single.js returned 9 for 0.
//
// Run: node 05_number_programs/07_digits.js 98765

export function reverseDigits(n) {
  const sign = Math.sign(n) || 1;
  let rest = Math.abs(n);
  let reversed = 0;
  while (rest > 0) {
    reversed = reversed * 10 + (rest % 10);
    rest = Math.trunc(rest / 10);
  }
  return sign * reversed;
}

export function sumOfDigits(n) {
  let rest = Math.abs(n);
  let sum = 0;
  while (rest > 0) {
    sum += rest % 10;
    rest = Math.trunc(rest / 10);
  }
  return sum;
}

// Repeatedly sum digits until one digit is left. The closed form uses n mod 9.
export function digitalRoot(n) {
  if (n === 0) return 0;
  return n % 9 === 0 ? 9 : n % 9;
}

export function isPalindromeNumber(n) {
  return n >= 0 && reverseDigits(n) === n;
}

if (import.meta.main) {
  const n = Number(process.argv[2] ?? 98765);
  console.log(`reverse of ${n} is ${reverseDigits(n)}`);
  console.log(`sum of digits of ${n} is ${sumOfDigits(n)}`);
  console.log(`digital root of ${n} is ${digitalRoot(n)}`);
  console.log(`12321 is a palindrome number: ${isPalindromeNumber(12321)}`);
}
