// Des fonctions peuvent être assignées à des variables

let multiply = function(a, b) {
  return a * b;
};

let result = multiply(4, 5);  // 20

// Exercice d'entretien technique :
// Écrivez une fonction expression `isEven` qui reçoit un entier et renvoie
// `true` s'il est pair, et `false` sinon. Appelez-la avec plusieurs valeurs
// pour vérifier son résultat, y compris avec zéro et un nombre négatif.

let isEven = function(number) {
  return number % 2 === 0;
};

console.log(isEven(4));  // true
console.log(isEven(5));  // false
console.log(isEven(0));  // true
console.log(isEven(-2)); // true
console.log(isEven(-3)); // false

