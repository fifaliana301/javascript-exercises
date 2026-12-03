
// exemple d'utilisation de paramètres et d'arguments dans une fonction

function greet(name, age) {  // name, age = parameters
  console.log(`Hello ${name}, you are ${age}`);
}

greet("John", 25);  // "John", 25 = arguments

// Utiliser les valeurs par défaut lorsqu'aucun argument n'est fourni 

function greet(name = "Guest") {
  return `Hello, ${name}!`;
}

greet("John");  // "Hello, John!"
greet();         // "Hello, Guest!"

// Valeurs par défaut multiples

function createUser(name = "Anonymous", age = 0, role = "user") {
  return { name, age, role };
}

createUser("John", 25, "admin"); // { name: "John", age: 25, role: "admin" }
createUser("Jane");               // { name: "Jane", age: 0, role: "user" }

// Paramètres REST
// Les paramètres REST permettent de représenter un nombre indéfini d'arguments sous forme de tableau.
// JavaScript ...args ≈ Python *args

function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

sum(1, 2, 3);        // 6
sum(1, 2, 3, 4, 5);  // 15


// Repos avec paramètres réguliers

function log(level, ...messages) {
  console.log(`[${level}]`);
  messages.forEach((msg) => console.log(msg));
}

log("INFO", "User logged in", "Session started");
// [INFO]
// User logged in
// Session started

// Répartition dans les appels de fonction 
// Decompeser un tableau en arguments individuels 

function multiply(a, b, c) {
  return a * b * c;
}

let numbers = [2, 3, 4];
multiply(...numbers);  // 24


