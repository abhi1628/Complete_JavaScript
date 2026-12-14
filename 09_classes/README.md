# 09. Classes and prototypes

`class` is the readable syntax for constructor functions and prototypes. Fields starting with `#` are truly private. `static` members belong to the class, not to instances. `extends` and `super` set up inheritance.

Under the hood every object has a prototype, and property lookup walks up the prototype chain. `03_prototypes.js` builds the same structure without `class` so you can see it.

Deep inheritance trees get rigid quickly. `04_mixins_and_composition.js` shows the alternative: build objects from small pieces of behaviour.

## Files

| File | Topic |
| --- | --- |
| [`01_classes.js`](01_classes.js) | Classes, private fields and static members |
| [`02_inheritance.js`](02_inheritance.js) | Inheritance and polymorphism |
| [`03_prototypes.js`](03_prototypes.js) | Prototypes: what classes are built on |
| [`04_mixins_and_composition.js`](04_mixins_and_composition.js) | Composition over inheritance |

## Run

```bash
node 09_classes/01_classes.js
for f in 09_classes/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Add `Triangle` to `02_inheritance.js` using Heron’s formula.
2. Give `BankAccount` a transaction history that callers can read but not change.
3. Write a `Temperature` class with `celsius`/`fahrenheit`/`kelvin` getters and setters.
