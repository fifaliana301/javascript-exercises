

// Exemple declaration de fonction avec parametre par defaut et retour implicite
function processData(data, transform) {
  return data.map(transform);
}

let numbers = [1, 2, 3, 4, 5];

// exemple expression avec utilisation de fonction fléchée  qui double chaque élément du tableau 
let doubled = processData(numbers, (n) => n * 2);
// [2, 4, 6, 8, 10]

let names = ["alice", "bob", "charlie"];
let capitalized = processData(names, (n) => n.charAt(0).toUpperCase() + n.slice(1));
// ["Alice", "Bob", "Charlie"]


// Parametre par defaut : une valeur qui sera utilisée si aucun argument n'est fourni pour ce paramètre.

function greet(name, greeting = "Hello") {
  return `${greeting}, ${name}!`;
}

greet("John");        // "Hello, John!"
greet("John", "Hi");  // "Hi, John!"

// Valeur de retour implicite : si aucune valeur n'est renvoyée, la fonction renvoie `undefined`.

// exemple de fonction avec retour implicite

function getFullName(first, last) {
  return `${first} ${last}`;
}

let name = getFullName("John", "Doe");  // "John Doe"

// exemple de fonction sans retour explicite
function noReturn() {
  console.log("This function does not return anything.");
}

noReturn();  // Affiche le message et renvoie `undefined`

