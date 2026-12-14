// Prototypes: what classes are built on
// Every object has a hidden link to a prototype. Property lookups walk this
// chain. class syntax creates the same structure as the code below.
//
// Run: node 09_classes/03_prototypes.js

export function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  return `${this.name} makes a sound`;
};

export function Dog(name) {
  Animal.call(this, name);
}
Object.setPrototypeOf(Dog.prototype, Animal.prototype);
Dog.prototype.speak = function () {
  return `${this.name} barks`;
};

if (import.meta.main) {
  const d = new Dog('Bruno');
  console.log(d.speak());
  console.log('chain:', Object.getPrototypeOf(d) === Dog.prototype, Object.getPrototypeOf(Dog.prototype) === Animal.prototype);
  console.log('own keys:', Object.keys(d), ' speak is inherited:', !Object.hasOwn(d, 'speak'));

  const base = { greet() { return `hi from ${this.who}`; } };
  const obj = Object.create(base, { who: { value: 'obj', enumerable: true } });
  console.log(obj.greet());
}
