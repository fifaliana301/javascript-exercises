// Une manière concise d'écrire des expressions de fonction

// Traditional
let greet = function(name) {
  return `Hello, ${name}!`;
};

// Arrow
let greetArrow = (name) => `Hello, ${name}!`;

// variations de syntaxe pour les fonctions fléchées
// 1. Parenthèses autour d'un seul paramètre sont optionnelles
let square = x => x * x;
// 2. Parenthèses sont nécessaires pour zéro ou plusieurs paramètres
let sayHello = () => "Hello!";
let add = (a, b) => a + b;
// 3. Accolades et return sont nécessaires pour plusieurs instructions
let multiply = (a, b) => {
  let result = a * b;
  return result;
}

// Rappel : Une expression unique = retour implicite. Plusieurs instructions = utilisez «{} et » return.

// Sans this engagement : Les fonctions fléchées héritent this de la portée extérieure

let person = {
  name: "John",
  greet() {
    console.log(`Hello, I'm ${this.name}`); // "John"
  },
  greetArrow: () => {
    console.log(`Hello, I'm ${this.name}`); // undefined
  }
};

person.greet();
person.greetArrow();

// Fonctions fléchées dans les rappels (callbacks)
// Un rappel est une fonction passée à une autre fonction, qui l'appellera
// au moment voulu. Ici, map appelle le rappel pour chaque élément du tableau.
let numbers = [1, 2, 3];

// Écriture classique du rappel
let doubled = numbers.map(function(number) {
  return number * 2;
});

// Même rappel écrit avec une fonction fléchée
let doubledArrow = numbers.map(number => number * 2);
console.log(doubled);      // [2, 4, 6]
console.log(doubledArrow); // [2, 4, 6]

// Exemple avec filter : on garde les nombres pairs
let evenNumbers = numbers.filter(number => number % 2 === 0);
console.log(evenNumbers); // [2]    

// forEach appelle aussi le rappel pour chaque élément
numbers.forEach(number => console.log(`Nombre : ${number}`));

// Exemple complet : Filtrer et transformer

let users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 17 },
  { name: "Charlie", age: 30 }
];

let adults = users.filter((user) => user.age >= 18);
let names = adults.map((user) => user.name.toUpperCase());

console.log(names); // ["ALICE", "CHARLIE"]

// Utilisation de fonctions fléchées pour gestion des promises

fetchData("https://api.example.com")
  .then((data) => console.log(data))
  .catch((error) => console.log(error));


