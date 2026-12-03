// Exercice d'entretien — niveau avancé :
// Implémentez `memoize` sous la forme d'une expression de fonction. Elle reçoit
// une fonction `fn` et renvoie une fonction qui mémorise les résultats de `fn`
// pour éviter de recalculer un résultat lorsque les mêmes arguments sont fournis.
// Utilisez une fermeture pour conserver le cache entre les appels. La fonction
// renvoyée doit préserver le `this` et transmettre tous les arguments à `fn`.
//
// Exemple attendu :
// const memoizedAdd = memoize(function(a, b) { return a + b; });
// memoizedAdd(2, 3); // calcule et renvoie 5
// memoizedAdd(2, 3); // renvoie 5 depuis le cache
//
// Précisez la stratégie de clé choisie pour le cache et ses limites, notamment
// lorsque les arguments sont des objets. Vérifiez aussi que deux appels avec
// des arguments différents ne partagent pas le même résultat.

let memoize = function(fn) {
  const cache = new Map();

  return function(...args) {
   
    let node = cache;
    for (const key of [this, ...args]) {
      if (!node.has(key)) {
        node.set(key, { next: new Map(), hasValue: false });
      }
      node = node.get(key);
    }

    if (node.hasValue) return node.value;

    node.value = fn.apply(this, args);
    node.hasValue = true;
    return node.value;
  };
};

const memoizedAdd = memoize(function(a, b) { return a + b; });
console.log(memoizedAdd(2, 3)); // 5
console.log(memoizedAdd(2, 3)); // 5 depuis le cache
console.log(memoizedAdd(2, 4)); // 6 : arguments différents

// Limite : les objets sont comparés par identité, pas par leur contenu.
// Le cache conserve aussi les clés et résultats tant qu'il reste accessible.

// Note : La stratégie de clé choisie est d'utiliser une Map imbriquée pour chaque
// Le cache est un arbre de Map : la première clé est `this`, puis chaque
// argument forme un niveau supplémentaire. Ainsi, chaque combinaison
// contexte/arguments possède son propre emplacement, sans concaténation de
// clés qui pourrait créer des collisions. Map compare les objets par identité.

// Parcourt (ou construit) le chemin correspondant à cet appel. Le nœud
// final contient le résultat associé à cette combinaison d'arguments.
// `hasValue` distingue un résultat déjà calculé de l'absence de résultat,
// même si `fn` renvoie `undefined`.

// En cas d'échec du cache, calcule une seule fois et mémorise le résultat.
// `apply` transmet le `this` d'origine et tous les arguments reçus.