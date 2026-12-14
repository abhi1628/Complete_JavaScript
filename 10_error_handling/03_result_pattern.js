// Returning results instead of throwing
// For expected failures (bad input) a result object can be easier to handle
// than exceptions. Exceptions stay for bugs and truly unexpected states.
//
// Run: node 10_error_handling/03_result_pattern.js

export const ok = (value) => ({ ok: true, value });
export const fail = (error) => ({ ok: false, error });

export function parseAge(text) {
  const n = Number(text);
  if (!Number.isInteger(n)) return fail(`"${text}" is not a whole number`);
  if (n < 0 || n > 150) return fail(`${n} is out of range`);
  return ok(n);
}

if (import.meta.main) {
  for (const input of ['34', 'thirty', '200']) {
    const result = parseAge(input);
    console.log(input.padEnd(7), result.ok ? `age ${result.value}` : `error: ${result.error}`);
  }
}
