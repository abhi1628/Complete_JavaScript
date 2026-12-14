// for, while and do...while
// do...while runs its body at least once; while may run zero times.
//
// Run: node 03_loops/01_for_while_do_while.js

if (import.meta.main) {
  for (let i = 1; i <= 3; i++) console.log('for iteration', i);

  let n = 3;
  while (n > 0) {
    console.log('while countdown', n);
    n--;
  }

  let attempts = 0;
  do {
    attempts++;
    console.log('do...while attempt', attempts);
  } while (attempts < 2);

  // break leaves the loop, continue skips to the next iteration
  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;
    if (i > 7) break;
    console.log('odd and at most 7:', i);
  }

  // labels let break leave an outer loop
  outer: for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      if (row * col === 2) {
        console.log(`found product 2 at (${row}, ${col})`);
        break outer;
      }
    }
  }
}
