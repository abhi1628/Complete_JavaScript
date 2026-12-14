// localStorage persistence with a schema version, so the stored format can
// change later without breaking old saved data.

const KEY = 'expense-tracker';
const VERSION = 1;

export function load(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(KEY);
    if (!raw) return { expenses: [], budget: 0 };
    const data = JSON.parse(raw);
    if (data.version !== VERSION) return { expenses: [], budget: 0 };
    return { expenses: data.expenses ?? [], budget: data.budget ?? 0 };
  } catch {
    return { expenses: [], budget: 0 };
  }
}

export function save(state, storage = globalThis.localStorage) {
  storage?.setItem(KEY, JSON.stringify({ version: VERSION, ...state }));
}
