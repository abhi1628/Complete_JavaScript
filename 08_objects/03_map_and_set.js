// Map, Set, WeakMap
// Map keeps insertion order, allows any key type and has .size.
// Set stores unique values. Since ES2025 Sets have union, intersection, etc.
//
// Run: node 08_objects/03_map_and_set.js

export const unique = (arr) => [...new Set(arr)];

export function groupCount(items) {
  const counts = new Map();
  for (const item of items) counts.set(item, (counts.get(item) ?? 0) + 1);
  return counts;
}

if (import.meta.main) {
  const visits = groupCount(['home', 'about', 'home', 'blog', 'home']);
  console.log(visits, 'size', visits.size);
  for (const [page, n] of visits) console.log(`${page}: ${n}`);

  const objKey = { id: 1 };
  const meta = new Map([[objKey, 'object as key']]);
  console.log(meta.get(objKey));

  console.log('unique:', unique([3, 1, 3, 2, 1]));

  const js = new Set(['Asha', 'Ravi', 'Meera']);
  const py = new Set(['Ravi', 'Kiran']);
  console.log('union:', js.union(py));
  console.log('intersection:', js.intersection(py));
  console.log('difference:', js.difference(py));
  console.log('isSubsetOf:', new Set(['Ravi']).isSubsetOf(js));

  // WeakMap holds keys weakly, so cached data goes away with the object
  const cache = new WeakMap();
  const node = {};
  cache.set(node, { computed: true });
  console.log('WeakMap has node:', cache.has(node));
}
