class Shape {
  constructor(name) { this.name = name; }
  getArea() { throw new Error("getArea() must be implemented"); }
  toString() { return `${this.name} with area ${this.getArea()}`; }
}

class Circle extends Shape {
  constructor(r) { super("Circle"); this.radius = r; }
  getArea() { return Math.PI * this.radius ** 2; }
}

class Rectangle extends Shape {
  constructor(w, h) { super("Rectangle"); this.w = w; this.h = h; }
  getArea() { return this.w * this.h; }
}

[new Circle(5), new Rectangle(4, 6)].forEach(s => console.log(s.toString()));
// "Circle with area 78.539..."
// "Rectangle with area 24"

// Mêmes résultats toString(), résultats différents — c'est le polymorphisme .