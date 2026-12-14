// Inheritance and polymorphism
//
// Run: node 09_classes/02_inheritance.js

export class Shape {
  constructor(name) {
    if (new.target === Shape) throw new TypeError('Shape is abstract');
    this.name = name;
  }
  area() {
    throw new Error('subclass must implement area()');
  }
  describe() {
    return `${this.name} with area ${this.area().toFixed(2)}`;
  }
}

export class Circle extends Shape {
  constructor(r) {
    super('circle');
    this.r = r;
  }
  area() {
    return Math.PI * this.r ** 2;
  }
}

export class Rectangle extends Shape {
  constructor(w, h) {
    super('rectangle');
    this.w = w;
    this.h = h;
  }
  area() {
    return this.w * this.h;
  }
}

export class Square extends Rectangle {
  constructor(side) {
    super(side, side);
    this.name = 'square';
  }
}

if (import.meta.main) {
  const shapes = [new Circle(1), new Rectangle(2, 3), new Square(4)];
  for (const s of shapes) console.log(s.describe());
  console.log('total area:', shapes.reduce((sum, s) => sum + s.area(), 0).toFixed(2));
  console.log('Square is a Rectangle:', shapes[2] instanceof Rectangle);
  try {
    new Shape('blob');
  } catch (err) {
    console.log(err.message);
  }
}
