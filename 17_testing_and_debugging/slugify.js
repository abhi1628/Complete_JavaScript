// Small module under test in 01_node_test_runner.test.js

export function slugify(text, { maxLength = 60 } = {}) {
  if (typeof text !== 'string') throw new TypeError('slugify expects a string');
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // strip accents
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLength)
    .replace(/-+$/, '');
}

export async function fetchTitle(fetchImpl, url) {
  const res = await fetchImpl(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  return /<title>(.*?)<\/title>/i.exec(html)?.[1] ?? null;
}

export function retryLater(fn, ms) {
  return new Promise((resolve) => setTimeout(() => resolve(fn()), ms));
}
