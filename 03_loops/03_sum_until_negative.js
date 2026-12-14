// Sum numbers until a stop value (originals: do_while.js, sum_of_pos.js)
// The originals called prompt() in a loop. Here the "user input" is an array
// so the logic can be tested; the loop shape is the same.
//
// Run: node 03_loops/03_sum_until_negative.js 4 8 15 -1 99

// do...while version: keeps adding while numbers are >= 0
export function sumUntilNegative(numbers) {
  let sum = 0;
  let i = 0;
  let num = 0;
  do {
    sum += num;
    num = numbers[i++] ?? -1; // running out of input acts like a stop value
  } while (num >= 0);
  return sum;
}

// while version: stops at the first number that is not > 0
export function sumOfPositives(numbers) {
  let sum = 0;
  let i = 0;
  while (i < numbers.length && numbers[i] > 0) {
    sum += numbers[i];
    i++;
  }
  return sum;
}

if (import.meta.main) {
  const input = process.argv.length > 2 ? process.argv.slice(2).map(Number) : [4, 8, 15, -1, 99];
  console.log('input:', input.join(' '));
  console.log('sumUntilNegative:', sumUntilNegative(input));
  console.log('sumOfPositives:  ', sumOfPositives(input));
}
