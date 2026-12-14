# Expense tracker

A single-page browser app in plain JavaScript, HTML and CSS. No framework, no build step.

![Expense tracker](../../docs/images/expense-tracker.png)

```bash
npx serve .        # from the repository root
# open http://localhost:3000/projects/expense-tracker/
```

(Any static server works, for example `python -m http.server`. Opening `index.html` directly from disk does not, because browsers block ES modules on `file://`.)

## Features

- Add expenses with inline validation messages
- Monthly total, per-category breakdown and a six-month bar chart drawn on `<canvas>`
- Monthly budget with a meter that turns amber at 80% and red when over
- Search and category filters
- Export to CSV and import from CSV (invalid rows are skipped and counted)
- Data saved in `localStorage`; light and dark themes follow the system setting
- "Add sample data" fills a few months so you can try it quickly

## Structure

| File | Role |
| --- | --- |
| `src/ledger.js` | Pure logic: validation, filtering, totals, monthly series, budget status, CSV. No DOM, so it is tested in Node. |
| `src/storage.js` | `localStorage` load/save with a schema version |
| `src/chart.js` | `layoutBars` (pure, tested) and `drawBars` (canvas, high-DPI aware) |
| `src/app.js` | DOM wiring: events, rendering, import and export |
| `test/ledger.test.js` | 14 tests for the logic, chart layout and storage |

Money is stored in paise (integers), so totals never drift: `0.1 + 0.2` rupees is `10 + 20` paise.

## Ideas for extending it

- Recurring expenses (rent every month) generated automatically.
- Multiple currencies with `Intl.NumberFormat` and a rate table.
- Make it installable offline with a web app manifest and a service worker.
