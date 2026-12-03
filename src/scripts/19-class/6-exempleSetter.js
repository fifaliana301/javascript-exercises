class Rectangle {
  #w; #h;

  constructor(w, h) { this.w = w; this.h = h; }

  get w() { return this.#w; }
  set w(v) { if (v <= 0) throw new Error("Must be positive"); this.#w = v; }
  get h() { return this.#h; }
  set h(v) { if (v <= 0) throw new Error("Must be positive"); this.#h = v; }

  get area() { return this.#w * this.#h; }
  get isSquare() { return this.#w === this.#h; }
}

let rect = new Rectangle(4, 6);
console.log(rect.area);      // 24
console.log(rect.isSquare);  // false