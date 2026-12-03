function add(a, b) {
  return a + b;
}

let result = add(5, 3);  // 8

console.log(result);  // 8

// Exercice d'entretien : Déclarez une fonction `isEven(number)` qui renvoie
// `true` si le nombre est pair et `false` sinon. Appelez-la avec 4 et 7,
// puis affichez les résultats dans la console.
function isEven(number) {
  return number % 2 === 0;
}

console.log(isEven(4));  // true
console.log(isEven(7));  // false
