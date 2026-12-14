import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  budgetStatus,
  createExpense,
  filterExpenses,
  formatMoney,
  monthlySeries,
  parseCsv,
  toCsv,
  total,
  totalsByCategory,
  validateExpense,
} from '../src/ledger.js';
import { layoutBars, niceMax } from '../src/chart.js';
import { load, save } from '../src/storage.js';

let n = 0;
const make = (description, amount, category, date) => createExpense({ description, amount, category, date }, `t${++n}`);

const sample = [
  make('Rent', 18000, 'Housing', '2026-11-01'),
  make('Groceries', 2350.5, 'Food', '2026-11-03'),
  make('Tea', 0.1, 'Food', '2026-11-04'),
  make('Coffee', 0.2, 'Food', '2026-11-04'),
  make('Metro', 500, 'Transport', '2026-12-02'),
  make('Rent', 18000, 'Housing', '2026-12-01'),
];

describe('validation', () => {
  it('accepts a good expense and stores paise', () => {
    assert.deepEqual(validateExpense({ description: 'x', amount: '12.5', category: 'Food', date: '2026-01-02' }), {});
    assert.equal(make('Lunch', '12.35', 'Food', '2026-01-02').amount, 1235);
  });

  it('reports each problem by field', () => {
    const errors = validateExpense({ description: ' ', amount: '-3', category: 'Pets', date: '2026-13-45' });
    assert.deepEqual(Object.keys(errors).sort(), ['amount', 'category', 'date', 'description']);
  });

  it('throws from createExpense with the field errors attached', () => {
    assert.throws(() => createExpense({ description: '', amount: 1, category: 'Food', date: '2026-01-01' }), (err) => 'description' in err.errors);
  });
});

describe('totals', () => {
  it('sums exactly in minor units', () => {
    const food = filterExpenses(sample, { category: 'Food' });
    assert.equal(total(food.filter((e) => e.description !== 'Groceries')), 30); // 0.1 + 0.2 = 0.30 exactly
    assert.equal(formatMoney(total(food)), '₹2,350.80');
  });

  it('groups by category, largest first', () => {
    const nov = filterExpenses(sample, { month: '2026-11' });
    assert.deepEqual(
      totalsByCategory(nov).map((c) => [c.category, c.total, c.count]),
      [
        ['Housing', 1_800_000, 1],
        ['Food', 235_080, 3],
      ],
    );
  });

  it('filters by month, category and search, newest first', () => {
    assert.deepEqual(filterExpenses(sample, { month: '2026-12' }).map((e) => e.description), ['Metro', 'Rent']);
    assert.deepEqual(filterExpenses(sample, { search: 'RENT' }).map((e) => e.date), ['2026-12-01', '2026-11-01']);
  });

  it('builds a month series with empty months and year boundaries', () => {
    const series = monthlySeries(sample, '2027-01', 4);
    assert.deepEqual(series.map((s) => s.month), ['2026-10', '2026-11', '2026-12', '2027-01']);
    assert.deepEqual(series.map((s) => s.total), [0, 2_035_080, 1_850_000, 0]);
  });

  it('reports budget levels', () => {
    assert.equal(budgetStatus(500, 0).level, 'none');
    assert.equal(budgetStatus(500, 1000).level, 'ok');
    assert.equal(budgetStatus(850, 1000).level, 'warning');
    assert.deepEqual(budgetStatus(1200, 1000), { level: 'over', ratio: 1.2, remaining: -200 });
  });
});

describe('CSV', () => {
  it('round-trips, including commas and quotes', () => {
    const tricky = [make('Dinner, "Sunday"', 1499.99, 'Food', '2026-12-07')];
    const csv = toCsv(tricky);
    assert.equal(csv, 'date,description,category,amount\n2026-12-07,"Dinner, ""Sunday""",Food,1499.99\n');
    const { imported, rejected } = parseCsv(csv);
    assert.equal(rejected.length, 0);
    assert.equal(imported[0].description, 'Dinner, "Sunday"');
    assert.equal(imported[0].amount, 149999);
  });

  it('skips invalid rows and reports their line numbers', () => {
    const { imported, rejected } = parseCsv('amount,category,date,description\r\n10,Food,2026-01-01,Snack\r\nabc,Food,2026-01-01,Bad\r\n');
    assert.equal(imported.length, 1);
    assert.deepEqual(rejected.map((r) => r.line), [3]);
  });
});

describe('chart layout', () => {
  it('rounds the axis to a nice maximum', () => {
    assert.deepEqual([0, 7, 13, 180, 2400, 999_999].map(niceMax), [1, 10, 20, 200, 2500, 1_000_000]);
  });

  it('places bars inside the plot area', () => {
    const { bars, ticks } = layoutBars(
      [
        { month: 'a', total: 50 },
        { month: 'b', total: 100 },
      ],
      { width: 300, height: 200 },
    );
    assert.equal(bars[1].h, ticks[0].y - ticks.at(-1).y);
    assert.equal(bars[0].h * 2, bars[1].h);
    for (const b of bars) assert.ok(b.x >= 56 && b.x + b.w <= 300 - 12);
  });
});

describe('storage', () => {
  it('saves and loads through any Storage-like object', () => {
    const mem = new Map();
    const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
    save({ expenses: sample.slice(0, 1), budget: 500000 }, storage);
    assert.deepEqual(load(storage), { expenses: sample.slice(0, 1), budget: 500000 });
  });

  it('ignores corrupt data', () => {
    const storage = { getItem: () => '{oops', setItem() {} };
    assert.deepEqual(load(storage), { expenses: [], budget: 0 });
  });
});
