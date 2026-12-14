// Nested loops: text patterns
//
// Run: node 03_loops/05_patterns.js 5

export function triangle(rows) {
  const lines = [];
  for (let i = 1; i <= rows; i++) lines.push('*'.repeat(i));
  return lines;
}

export function pyramid(rows) {
  const lines = [];
  for (let i = 1; i <= rows; i++) lines.push(' '.repeat(rows - i) + '*'.repeat(2 * i - 1));
  return lines;
}

export function floyd(rows) {
  const lines = [];
  let n = 1;
  for (let i = 1; i <= rows; i++) {
    const row = [];
    for (let j = 0; j < i; j++) row.push(n++);
    lines.push(row.join(' '));
  }
  return lines;
}

if (import.meta.main) {
  const rows = Number(process.argv[2] ?? 5);
  console.log(triangle(rows).join('\n'), '\n');
  console.log(pyramid(rows).join('\n'), '\n');
  console.log(floyd(rows).join('\n'));
}
