// UI wiring: reads the form, renders the list, summary and chart.

import {
  CATEGORIES,
  budgetStatus,
  createExpense,
  filterExpenses,
  formatMoney,
  monthOf,
  monthlySeries,
  parseCsv,
  toCsv,
  toMinor,
  total,
  totalsByCategory,
  validateExpense,
} from './ledger.js';
import { load, save } from './storage.js';
import { drawBars } from './chart.js';

const $ = (sel) => document.querySelector(sel);
const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time

const state = { ...load(), month: monthOf(today()), category: '', search: '' };

function persist() {
  save({ expenses: state.expenses, budget: state.budget });
}

function fillSelect(select, options, { blank } = {}) {
  select.replaceChildren(
    ...(blank ? [new Option(blank, '')] : []),
    ...options.map((o) => new Option(o, o)),
  );
}

function monthLabel(month, style = 'long') {
  const [y, m] = month.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('en-IN', { month: style, year: style === 'long' ? 'numeric' : undefined });
}

function renderList(items) {
  const list = $('#expenses');
  if (!items.length) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = state.expenses.length ? 'Nothing matches these filters.' : 'No expenses yet. Add one above.';
    list.replaceChildren(empty);
    return;
  }
  list.replaceChildren(
    ...items.map((e) => {
      const li = $('#expense-row').content.firstElementChild.cloneNode(true);
      li.querySelector('.desc').textContent = e.description;
      li.querySelector('.meta').textContent = `${e.category} · ${new Date(e.date + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`;
      li.querySelector('.amount').textContent = formatMoney(e.amount);
      li.querySelector('button').dataset.id = e.id;
      li.querySelector('button').setAttribute('aria-label', `Delete ${e.description}`);
      return li;
    }),
  );
}

function renderSummary(monthItems) {
  const spent = total(monthItems);
  $('#month-title').textContent = monthLabel(state.month);
  $('#spent').textContent = formatMoney(spent);
  $('#count').textContent = `${monthItems.length} expense${monthItems.length === 1 ? '' : 's'}`;

  const status = budgetStatus(spent, state.budget);
  const meter = $('#budget-meter');
  meter.hidden = status.level === 'none';
  meter.dataset.level = status.level;
  meter.querySelector('.fill').style.width = `${Math.min(status.ratio, 1) * 100}%`;
  meter.querySelector('.label').textContent =
    status.level === 'none'
      ? ''
      : status.remaining >= 0
        ? `${formatMoney(status.remaining)} left of ${formatMoney(state.budget)}`
        : `${formatMoney(-status.remaining)} over a ${formatMoney(state.budget)} budget`;

  const breakdown = totalsByCategory(monthItems);
  $('#categories').replaceChildren(
    ...breakdown.map(({ category, total: t }) => {
      const row = document.createElement('li');
      const share = spent ? Math.round((t / spent) * 100) : 0;
      row.innerHTML = '<span></span><span class="bar"><i></i></span><span></span>';
      row.children[0].textContent = category;
      row.children[1].firstElementChild.style.width = `${share}%`;
      row.children[2].textContent = `${formatMoney(t)} (${share}%)`;
      return row;
    }),
  );
}

function render() {
  const monthItems = filterExpenses(state.expenses, { month: state.month });
  const visible = filterExpenses(monthItems, { category: state.category, search: state.search });
  renderList(visible);
  renderSummary(monthItems);
  const compact = new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 });
  drawBars($('#chart'), monthlySeries(state.expenses, state.month, 6), {
    format: (v) => '₹' + compact.format(v / 100),
    label: (d) => monthLabel(d.month, 'short'),
    highlight: state.month,
  });
}

function showErrors(errors) {
  for (const field of ['description', 'amount', 'category', 'date']) {
    const input = $(`#expense-form [name=${field}]`);
    input.setAttribute('aria-invalid', field in errors);
    input.closest('label').querySelector('.error').textContent = errors[field] ?? '';
  }
}

function init() {
  fillSelect($('#expense-form [name=category]'), CATEGORIES);
  fillSelect($('#filter-category'), CATEGORIES, { blank: 'All categories' });
  $('#expense-form [name=date]').value = today();
  $('#month').value = state.month;
  $('#budget').value = state.budget ? state.budget / 100 : '';

  $('#expense-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = Object.fromEntries(new FormData(event.target));
    const errors = validateExpense(input);
    showErrors(errors);
    if (Object.keys(errors).length) return;
    const expense = createExpense(input);
    state.expenses.push(expense);
    state.month = monthOf(expense.date);
    $('#month').value = state.month;
    persist();
    event.target.reset();
    $('#expense-form [name=date]').value = expense.date;
    $('#expense-form [name=category]').value = expense.category;
    $('#expense-form [name=description]').focus();
    render();
  });

  $('#expenses').addEventListener('click', (event) => {
    const id = event.target.closest('button[data-id]')?.dataset.id;
    if (!id) return;
    state.expenses = state.expenses.filter((e) => e.id !== id);
    persist();
    render();
  });

  $('#month').addEventListener('change', (e) => {
    state.month = e.target.value || monthOf(today());
    render();
  });
  $('#filter-category').addEventListener('change', (e) => {
    state.category = e.target.value;
    render();
  });
  $('#search').addEventListener('input', (e) => {
    state.search = e.target.value;
    render();
  });
  $('#budget').addEventListener('change', (e) => {
    state.budget = e.target.value ? toMinor(e.target.value) : 0;
    persist();
    render();
  });

  $('#export').addEventListener('click', () => {
    const blob = new Blob([toCsv(filterExpenses(state.expenses))], { type: 'text/csv' });
    const link = Object.assign(document.createElement('a'), {
      href: URL.createObjectURL(blob),
      download: `expenses-${today()}.csv`,
    });
    link.click();
    URL.revokeObjectURL(link.href);
  });

  $('#import').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const { imported, rejected } = parseCsv(await file.text());
    state.expenses.push(...imported);
    persist();
    $('#import-status').textContent =
      `Imported ${imported.length} row(s)` + (rejected.length ? `, skipped ${rejected.length} invalid row(s)` : '');
    e.target.value = '';
    render();
  });

  $('#sample').addEventListener('click', () => {
    state.expenses.push(...sampleData());
    persist();
    render();
  });

  new ResizeObserver(() => render()).observe($('#chart'));
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', render); // canvas colours are read at draw time
  render();
}

function sampleData() {
  const base = new Date();
  const rows = [
    ['Groceries', 2350, 'Food', 0, 3],
    ['Metro card top-up', 500, 'Transport', 0, 5],
    ['Electricity bill', 1840, 'Utilities', 0, 7],
    ['Rent', 18000, 'Housing', 0, 1],
    ['Movie night', 760, 'Entertainment', 0, 9],
    ['Online course', 2999, 'Education', 1, 12],
    ['Pharmacy', 430, 'Health', 1, 18],
    ['Rent', 18000, 'Housing', 1, 1],
    ['Groceries', 3120, 'Food', 1, 10],
    ['Rent', 18000, 'Housing', 2, 1],
    ['Shoes', 2799, 'Shopping', 2, 20],
    ['Groceries', 2875, 'Food', 2, 8],
    ['Rent', 17000, 'Housing', 3, 1],
    ['Cab to airport', 980, 'Transport', 3, 14],
  ];
  return rows.map(([description, amount, category, monthsAgo, day]) => {
    const d = new Date(base.getFullYear(), base.getMonth() - monthsAgo, Math.min(day, 28));
    return createExpense({ description, amount, category, date: d.toLocaleDateString('en-CA') });
  });
}

init();
