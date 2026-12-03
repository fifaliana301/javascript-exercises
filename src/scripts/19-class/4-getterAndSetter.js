class Temperature {
  #celsius;

  constructor(celsius) { this.celsius = celsius; }

  get celsius() { return this.#celsius; }

  set celsius(value) {
    if (value < -273.15) throw new Error("Below absolute zero!");
    this.#celsius = value;
  }

  get fahrenheit() { return (this.#celsius * 9/5) + 32; }
  set fahrenheit(value) { this.celsius = (value - 32) * 5/9; }
}

let temp = new Temperature(100);
console.log(temp.fahrenheit);  // 212
temp.fahrenheit = 32;
console.log(temp.celsius);     // 0

// get — Runs when you read the property
// set — Runs when you assign a value