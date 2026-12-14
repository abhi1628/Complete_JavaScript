// Regular expressions
// Named groups, global matching with matchAll, and validation.
//
// Run: node 06_strings/04_regex.js

export function parseDate(text) {
  const m = /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/.exec(text);
  if (!m) return null;
  const { year, month, day } = m.groups;
  return { year: Number(year), month: Number(month), day: Number(day) };
}

export function extractHashtags(text) {
  return [...text.matchAll(/#(\w+)/g)].map((m) => m[1]);
}

export const isHexColor = (s) => /^#(?:[0-9a-f]{3}){1,2}$/i.test(s);

export function maskEmail(email) {
  return email.replace(/^(.)(.*)(@.*)$/, (_, first, middle, domain) => first + '*'.repeat(middle.length) + domain);
}

if (import.meta.main) {
  console.log(parseDate('2026-12-14'), parseDate('14/12/2026'));
  console.log(extractHashtags('Learning #javascript and #regex today'));
  console.log(['#fff', '#12ab9f', '#12ab9'].map((c) => `${c}: ${isHexColor(c)}`).join(', '));
  console.log(maskEmail('someone@example.com'));
}
