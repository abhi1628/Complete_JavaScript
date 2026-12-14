// Pure ledger logic: no DOM, no storage. Runs in the browser and in Node,
// which is what lets test/ledger.test.js cover it.
//
// Amounts are stored in paise (integer minor units) so sums never pick up
// floating point errors: 0.1 + 0.2 rupees is 10 + 20 paise.

export const CATEGORIES = ['Food', 'Transport', 'Housing', 'Utilities', 'Health', 'Shopping', 'Entertainment', 'Education', 'Other'];

export const toMinor = (amount) => Math.round(Number(amount) * 100);
export const fromMinor = (minor) => minor / 100;

export function formatMoney(minor, { currency = 'INR', locale = 'en-IN' } = {}) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(fromMinor(minor));
}

export function validateExpense(input) {
  const errors = {};
  const amount = Number(input.amount);
  if (!input.description?.trim()) errors.description = 'Description is required';
  else if (input.description.trim().length > 80) errors.description = 'Keep it under 80 characters';
  if (!Number.isFinite(amount) || amount <= 0) errors.amount = 'Amount must be a positive number';
  else if (amount > 10_000_000) errors.amount = 'Amount looks too large';
  if (!CATEGORIES.includes(input.category)) errors.category = 'Pick a category';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date ?? '') || Number.isNaN(Date.parse(input.date))) errors.date = 'Pick a date';
  return errors;
}

let counter = 0;
const newId = () => globalThis.crypto?.randomUUID?.() ?? `id-${Date.now()}-${++counter}`;

export function createExpense({ description, amount, category, date }, id = newId()) {
  const errors = validateExpense({ description, amount, category, date });
  if (Object.keys(errors).length) throw Object.assign(new Error('invalid expense'), { errors });
  return { id, description: description.trim(), amount: toMinor(amount), category, date };
}

export const monthOf = (date) => date.slice(0, 7); // 'YYYY-MM'

export function filterExpenses(expenses, { month, category, search } = {}) {
  const needle = search?.trim().toLowerCase();
  return expenses
    .filter((e) => (!month || monthOf(e.date) === month) && (!category || e.category === category))
    .filter((e) => !needle || e.description.toLowerCase().includes(needle))
    .toSorted((a, b) => b.date.localeCompare(a.date) || b.amount - a.amount);
}

export const total = (expenses) => expenses.reduce((sum, e) => sum + e.amount, 0);

export function totalsByCategory(expenses) {
  const groups = Object.groupBy(expenses, (e) => e.category);
  return Object.entries(groups)
    .map(([category, items]) => ({ category, total: total(items), count: items.length }))
    .toSorted((a, b) => b.total - a.total);
}

// Totals for the `count` months ending at `endMonth`, oldest first, zeros included
export function monthlySeries(expenses, endMonth, count = 6) {
  const [y, m] = endMonth.split('-').map(Number);
  const months = Array.from({ length: count }, (_, i) => {
    const d = new Date(Date.UTC(y, m - 1 - (count - 1 - i), 1));
    return d.toISOString().slice(0, 7);
  });
  const sums = new Map(months.map((mo) => [mo, 0]));
  for (const e of expenses) {
    const mo = monthOf(e.date);
    if (sums.has(mo)) sums.set(mo, sums.get(mo) + e.amount);
  }
  return months.map((month) => ({ month, total: sums.get(month) }));
}

export function budgetStatus(spentMinor, budgetMinor) {
  if (!budgetMinor) return { level: 'none', ratio: 0 };
  const ratio = spentMinor / budgetMinor;
  return { level: ratio >= 1 ? 'over' : ratio >= 0.8 ? 'warning' : 'ok', ratio, remaining: budgetMinor - spentMinor };
}

const csvCell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replaceAll('"', '""')}"` : String(v));

export function toCsv(expenses) {
  const rows = expenses.map((e) => [e.date, e.description, e.category, fromMinor(e.amount).toFixed(2)].map(csvCell).join(','));
  return ['date,description,category,amount', ...rows].join('\n') + '\n';
}

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      if (row.some((c) => c !== '')) rows.push(row);
      row = [];
      cell = '';
    } else cell += ch;
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  const [header, ...body] = rows;
  const idx = Object.fromEntries(header.map((h, i) => [h.trim().toLowerCase(), i]));
  const imported = [];
  const rejected = [];
  body.forEach((cells, n) => {
    const input = {
      date: cells[idx.date],
      description: cells[idx.description],
      category: cells[idx.category],
      amount: cells[idx.amount],
    };
    try {
      imported.push(createExpense(input));
    } catch (err) {
      rejected.push({ line: n + 2, errors: err.errors });
    }
  });
  return { imported, rejected };
}
