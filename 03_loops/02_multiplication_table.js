// Multiplication table (original: print_table.js)
//
// Run: node 03_loops/02_multiplication_table.js 7 12

export function table(n, upTo = 10) {
  const rows = [];
  for (let i = 1; i <= upTo; i++) rows.push(`${n} x ${String(i).padStart(2)} = ${n * i}`);
  return rows;
}

if (import.meta.main) {
  const [n = 7, upTo = 10] = process.argv.slice(2).map(Number);
  console.log(table(n, upTo).join('\n'));
}
