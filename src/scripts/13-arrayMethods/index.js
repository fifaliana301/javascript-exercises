// map : Crée un nouveau tableau en transformant chaque élément

let numbers = [1, 2, 3, 4, 5];
let doubled = numbers.map((n) => n * 2);
// [2, 4, 6, 8, 10]

// Filtrer :Crée un nouveau tableau contenant les éléments qui réussissent un test 

let evens = numbers.filter((n) => n % 2 === 0);
// [2, 4]

// reduce : Réduit un tableau à une seule valeur en appliquant une fonction
let sum = numbers.reduce((acc, currentValue) => acc + currentValue, 0);
// 15
// N'oubliez pas : il faut toujours fournir une valeur initiale pour reduceéviter les erreurs liées aux tableaux vides.

// accumulator (acc) : stocke le résultat accumulé.
// currentValue : élément actuellement parcouru.
// 0 : valeur initiale de l'accumulateur (deuxième argument).

// Exemple A : construire un tableau

const numbersArray = [1, 2, 3];

const result = numbers.reduce((acc, current) => {
  acc.push(current * 2);
  return acc;
}, []);

console.log(result); // [2, 4, 6]

// Ici, [] est la valeur initiale : on commence avec un tableau vide

// Exemple B : construire un objet

const namesArray = ["Alice", "Bob", "Alice"];

const resultObj = names.reduce((acc, name) => {
  acc[name] = (acc[name] || 0) + 1;
  return acc;
}, {});

console.log(resultObj);
// { Alice: 2, Bob: 1 }

// Ici, {} est la valeur initiale : on commence avec un objet vide.

// find : Retourne le premier élément qui satisfait une condition
let firstEven = numbers.find((n) => n % 2 === 0);
// 2

//  forEach : Exécute une fonction pour chaque élément du tableau

numbers.forEach((n, i) => console.log(`Index ${i}: ${n}`));

// Conseil : À utiliser forEachpour les effets secondaires, mappour les transformations.

// Exemple find et FindIndex

let users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

let user = users.find((u) => u.id === 2);     // { id: 2, name: "Bob" }
let index = users.findIndex((u) => u.id === 2); // 1

// some : Vérifie si au moins un élément satisfait une condition
// every : Vérifie si tous les éléments satisfont une condition

numbers.some((n) => n % 2 === 0);  // true (at least one)
numbers.every((n) => n > 0);       // true (all)

// autre exemple utilise some et every
let ages = [12, 18, 25, 16, 30];
ages.some((age) => age >= 18);  // true (at least one)
ages.every((age) => age >= 18); // false (not all)

// Complete Example: Data Pipeline

let products = [
  { name: "Laptop", price: 999, inStock: true },
  { name: "Phone", price: 699, inStock: false },
  { name: "Tablet", price: 499, inStock: true }
];

let names = products.filter((p) => p.inStock).map((p) => p.name);
let total = products.filter((p) => p.inStock).reduce((s, p) => s + p.price, 0);

console.log(names); // ["Laptop", "Tablet"]
console.log(total); // 1498