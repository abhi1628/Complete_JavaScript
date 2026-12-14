// Function declarations, expressions and arrow functions
// Declarations are hoisted (callable before the line they are on).
// Arrow functions have no own `this`, which is what you want in callbacks.
//
// Run: node 04_functions/01_declarations_and_arrows.js

console.log('hoisted call:', square(4));

export function square(x) {
  return x * x;
}

export const cube = function (x) {
  return x * x * x;
};

export const double = (x) => x * 2;

export const toPoint = (x, y) => ({ x, y }); // wrap an object literal in ()

if (import.meta.main) {
  console.log('cube(3):', cube(3), ' double(21):', double(21), ' toPoint:', toPoint(1, 2));

  const counter = {
    count: 0,
    startArrow() {
      [1, 2, 3].forEach(() => this.count++); // arrow keeps the method's this
      return this.count;
    },
  };
  console.log('arrow callbacks see this.count =', counter.startArrow());
}
