// LRU cache
// A Map remembers insertion order, so deleting and re-inserting a key moves
// it to the end. The first key is then always the least recently used.
//
// Run: node 16_data_structures_algorithms/07_lru_cache.js

export class LRUCache {
  #map = new Map();
  constructor(capacity) {
    if (capacity < 1) throw new RangeError('capacity must be at least 1');
    this.capacity = capacity;
  }
  get(key) {
    if (!this.#map.has(key)) return undefined;
    const value = this.#map.get(key);
    this.#map.delete(key);
    this.#map.set(key, value);
    return value;
  }
  set(key, value) {
    this.#map.delete(key);
    this.#map.set(key, value);
    if (this.#map.size > this.capacity) this.#map.delete(this.#map.keys().next().value);
    return this;
  }
  keys() {
    return [...this.#map.keys()];
  }
}

if (import.meta.main) {
  const cache = new LRUCache(3);
  cache.set('a', 1).set('b', 2).set('c', 3);
  cache.get('a'); // a is now most recent
  cache.set('d', 4); // evicts b
  console.log('keys (oldest first):', cache.keys());
  console.log('b evicted:', cache.get('b') === undefined);
}
