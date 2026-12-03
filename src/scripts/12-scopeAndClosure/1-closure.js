
function createCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}

let counter = createCounter();
counter(); // 1
counter(); // 2
counter(); // 3

// Une fermeture est une fonction qui conserve en mémoire sa portée extérieure :
// N'oubliez pas : la fonction interne conserve l'accès countmême après createCounter()son retour.

// Clôtures pratiques : Confidentialité des données

function createUser(name) {
  let _name = name;
  return {
    getName() { return _name; },
    setName(newName) { _name = newName; }
  };
}

let user = createUser("John");
user.getName();  // "John"
user.setName("Jane");
user.getName();  // "Jane"

// Exemple complet : Mémotisation

// Créer une fonction de mémorisation (Memoization)
// Intermédiaire +
// Énoncé :

// Écrire une fonction memoize(fn) qui reçoit une fonction et retourne une nouvelle fonction.

// Cette nouvelle fonction doit mémoriser les résultats déjà calculés pour éviter de refaire les mêmes calculs.

// Contraintes :
// - Utiliser Closure.
// - Utiliser un objet ou un Map pour stocker les résultats.
// - Si un argument a déjà été calculé, retourner le résultat mémorisé.

function memoize(fn) {
  let cache = {};
  return function(...args) {
    let key = JSON.stringify(args);
    if (key in cache) return cache[key];
    let result = fn(...args);
    cache[key] = result;
    return result;
  };
}

let square = memoize((n) => n * n);
square(5); // 25 (computed)
square(5); // 25 (cached)

