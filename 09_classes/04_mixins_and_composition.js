// Composition over inheritance
// Small behaviours combined into objects, instead of a deep class tree.
//
// Run: node 09_classes/04_mixins_and_composition.js

const canWalk = (state) => ({ walk: () => `${state.name} walks` });
const canSwim = (state) => ({ swim: () => `${state.name} swims` });
const canFly = (state) => ({ fly: () => `${state.name} flies` });

export function createDuck(name) {
  const state = { name };
  return Object.assign({}, canWalk(state), canSwim(state), canFly(state));
}

export function createFish(name) {
  const state = { name };
  return { ...canSwim(state) };
}

// Class mixin: a function that takes a class and returns an extended one
export const Serializable = (Base) =>
  class extends Base {
    toJSON() {
      return { type: this.constructor.name, ...this };
    }
  };

export class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
}
export class SerializablePoint extends Serializable(Point) {}

if (import.meta.main) {
  const duck = createDuck('Donald');
  console.log(duck.walk(), '|', duck.swim(), '|', duck.fly());
  const fish = createFish('Nemo');
  console.log(fish.swim(), '| can fly:', 'fly' in fish);
  console.log(JSON.stringify(new SerializablePoint(1, 2)));
}
