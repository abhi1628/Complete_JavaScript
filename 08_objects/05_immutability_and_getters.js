// Getters, setters, freeze and property descriptors
//
// Run: node 08_objects/05_immutability_and_getters.js

export function createTemperature(celsius = 0) {
  return {
    celsius,
    get fahrenheit() {
      return (this.celsius * 9) / 5 + 32;
    },
    set fahrenheit(f) {
      this.celsius = ((f - 32) * 5) / 9;
    },
  };
}

if (import.meta.main) {
  const t = createTemperature(25);
  console.log('25 C =', t.fahrenheit, 'F');
  t.fahrenheit = 212;
  console.log('212 F =', t.celsius, 'C');

  const config = Object.freeze({ api: 'https://example.com', limits: { rpm: 60 } });
  try {
    config.api = 'changed';
  } catch {
    // modules are strict, so writing to a frozen object throws
    console.log('cannot change a frozen object');
  }
  config.limits.rpm = 1; // freeze is shallow
  console.log('nested object still changed:', config.limits.rpm);

  const account = {};
  Object.defineProperty(account, 'id', { value: 42, writable: false, enumerable: false });
  console.log('id:', account.id, ' keys:', Object.keys(account));
}
