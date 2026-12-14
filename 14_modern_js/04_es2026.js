// ES2026 highlights that Node 26 ships
// Error.isError, Uint8Array base64/hex, Iterator.concat, and Temporal,
// the replacement for Date. Math.sumPrecise is part of ES2026 but is not
// in V8 yet, so it is shown only when available.
// Requires: Node 26+
//
// Run: node 14_modern_js/04_es2026.js

if (import.meta.main) {
  console.log('Error.isError:', Error.isError(new TypeError('x')), Error.isError({ message: 'fake' }));

  const bytes = new TextEncoder().encode('Hello');
  console.log('toBase64:', bytes.toBase64(), ' toHex:', bytes.toHex());
  console.log('fromBase64:', new TextDecoder().decode(Uint8Array.fromBase64('SGVsbG8=')));

  console.log('Iterator.concat:', Iterator.concat([1, 2], new Set([3])).toArray());

  const today = Temporal.PlainDate.from('2026-12-14');
  console.log('Temporal add 30 days:', today.add({ days: 30 }).toString());
  const meeting = Temporal.ZonedDateTime.from('2026-12-14T10:00[Asia/Kolkata]');
  console.log('same instant in London:', meeting.withTimeZone('Europe/London').toPlainTime().toString());
  const span = Temporal.PlainDate.from('2026-01-01').until(today, { largestUnit: 'months' });
  console.log('since Jan 1:', span.toString(), `(${span.months} months, ${span.days} days)`);

  if (typeof Math.sumPrecise === 'function') console.log('sumPrecise:', Math.sumPrecise([0.1, 0.2]));
  else console.log('Math.sumPrecise: not available in this Node yet');
}
