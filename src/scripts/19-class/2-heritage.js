class Employee {
  constructor(name, salary) { this.name = name; this.salary = salary; }
  getBonus() { return this.salary * 0.1; }
  describe() { return `${this.name}: $${this.salary} + $${this.getBonus()} bonus`; }
}

class Manager extends Employee {
  constructor(name, salary, dept) {
    super(name, salary);
    this.department = dept;
    this.reports = [];
  }
  getBonus() { return this.salary * 0.2; }
  addReport(emp) { this.reports.push(emp); return this; }
  describe() { return `${super.describe()} (Manager of ${this.department})`; }
}

class Developer extends Employee {
  constructor(name, salary, langs) {
    super(name, salary);
    this.languages = langs;
  }
  getBonus() { return this.salary * 0.15; }
  describe() { return `${super.describe()} (Dev: ${this.languages.join(", ")})`; }
}

let dev = new Developer("Alice", 80000, ["JS", "Python"]);
let mgr = new Manager("John", 120000, "Engineering");
console.log(dev.describe());  // "Alice: $80000 + $12000 bonus (Dev: JS, Python)"
console.log(mgr.describe());  // "John: $120000 + $24000 bonus (Manager of Engineering)"