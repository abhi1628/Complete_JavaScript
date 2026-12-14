// A small module used by 01_modules.js.
// Named exports are listed by name when importing; a module can have one
// default export as well.

export const PI2 = Math.PI * 2;

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function roundTo(value, places = 2) {
  const f = 10 ** places;
  return Math.round(value * f) / f;
}

export default function mean(values) {
  return values.reduce((a, b) => a + b, 0) / values.length;
}
