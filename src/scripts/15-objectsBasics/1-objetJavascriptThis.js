// Les fonctions à l'intérieur des objets sont appelées méthodes

let person = {
  name: "John",
  greet() {
    return `Hello, I'm ${this.name}!`;
  }
};

person.greet(); // "Hello, I'm John!"

// `this` fait référence à l'objet qui a appelé la méthode. Cette valeur est déterminée lors de l'appel, et non lors de la définition de la méthode.

// Chaînage de méthodes Retournez thispour activer le chaînage

let calculator = {
  value: 0,
  add(n) { this.value += n; return this; },
  subtract(n) { this.value -= n; return this; },
  getResult() { return this.value; }
};

calculator.add(10).subtract(3).getResult(); // 7



