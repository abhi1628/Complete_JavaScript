// JSON
// JSON.stringify drops functions and undefined, and turns Dates into strings.
// A reviver can turn them back.
//
// Run: node 08_objects/04_json.js

export function parseWithDates(text) {
  return JSON.parse(text, (key, value) =>
    typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value) ? new Date(value) : value,
  );
}

if (import.meta.main) {
  const order = { id: 7, items: ['tea', 'cake'], placed: new Date('2026-01-15T10:30:00Z'), note: undefined };
  const text = JSON.stringify(order);
  console.log('compact:', text);
  console.log('pretty:\n' + JSON.stringify(order, null, 2));
  console.log('only id and items:', JSON.stringify(order, ['id', 'items']));

  const back = parseWithDates(text);
  console.log('placed is a Date again:', back.placed instanceof Date, back.placed.getUTCFullYear());

  try {
    JSON.parse("{'single': 'quotes'}");
  } catch (err) {
    console.log('invalid JSON:', err.name);
  }
}
