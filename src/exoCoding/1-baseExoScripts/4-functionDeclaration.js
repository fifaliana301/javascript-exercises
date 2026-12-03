// Exercice plus senior : Déclarez une fonction `once(fn)` qui renvoie une
// nouvelle fonction. Celle-ci doit appeler `fn` au plus une fois, avec le
// contexte (`this`) et les arguments reçus, puis renvoyer le même résultat
// lors de tous les appels suivants.

function once(fn) {
  let hasBeenCalled = false;
  let cachedResult;

  return function (...args) {
    if (!hasBeenCalled) {
      hasBeenCalled = true;
      cachedResult = fn.apply(this, args);
      return cachedResult;
    }

    return cachedResult;
  };
}

const addOneOnce = once(function (value) {
  return value + 1;
});

console.log(addOneOnce(5));  // 6
console.log(addOneOnce(10)); // 6

const user = {
  name: 'Alice',
  greet(message) {
    return `${this.name} dit : ${message}`;
  },
};

const greetOnce = once(user.greet);
console.log(greetOnce.call(user, 'bonjour')); // Alice dit : bonjour
console.log(greetOnce.call(user, 'encore'));  // Alice dit : bonjour

// `once(fn)` garde en mémoire le premier résultat et le réutilise pour tous
// les appels suivants. Elle empêche également l'exécution de `fn` plus d'une
// fois, tout en conservant le contexte (`this`) du premier appel.

