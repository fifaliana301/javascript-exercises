/*Énoncé : Séparer le premier élément du reste

Écrire une fonction getFirstAndRest qui prend un tableau et retourne un objet contenant :
- first : le premier élément.
- rest : tous les autres éléments.
Contraintes :

- Utiliser la déstructuration avec Rest.

Exemple :
getFirstAndRest([10, 20, 30, 40]);

**/

// Solution :

function getFirstAndRest(arr) {
  const [first, ...rest] = arr;
  return { first, rest };
}

// Test
console.log(getFirstAndRest([10, 20, 30, 40])); // { first: 10, rest: [20, 30, 40] }

/*Calculer la moyenne avec Rest
Énoncé :

Écrire une fonction calculateAverage qui accepte un nombre variable de notes et retourne leur moyenne.

Contraintes :
- Utiliser Rest Parameters.
- Ne pas utiliser de bibliothèque externe.
- Gérer le cas où aucun argument n'est fourni.
Exemple :
calculateAverage(12, 15, 18, 10);
// Résultat : 13.75

calculateAverage(10, 20);
// Résultat : 15
**/

// Solution :

function calculateAverage(...grades) {
  if (grades.length === 0) return 0;

  const total = grades.reduce((sum, grade) => sum + grade, 0);
  return total / grades.length;
}

// Test
console.log(calculateAverage(12, 15, 18, 10)); // 13.75
console.log(calculateAverage(10, 20)); // 15
console.log(calculateAverage()); // 0

/***
 * Supprimer les doublons en fusionnant des tableaux
Énoncé :

Écrire une fonction mergeUnique qui accepte plusieurs tableaux en arguments et retourne un seul tableau sans doublons.

Contraintes :
- Utiliser Rest Parameters.
- Utiliser Spread pour décomposer les tableaux.
- Utiliser Set pour supprimer les doublons.
Exemple :
mergeUnique(
    [1, 2, 3],
    [2, 3, 4],
    [4, 5, 6]
);

// Résultat : [1, 2, 3, 4, 5, 6]
 */

// Solution :

// solution sans utiliser flat
function mergeUniqueNoFlat(...arrays) {
    const merged = arrays.reduce((acc, current) => {
        return [...acc, ...current];
    }, []);

    return [...new Set(merged)];
}

function mergeUnique(...arrays) {
  return [...new Set(arrays.flat())];
}



// Test
console.log(mergeUnique([1, 2, 3], [2, 3, 4], [4, 5, 6])); // [1, 2, 3, 4, 5, 6]


/***
 * Calculer les statistiques
Énoncé :

Écrire une fonction getStatistics qui accepte un nombre variable de nombres et retourne un objet contenant :
- min : le minimum.
- max : le maximum.
- sum : la somme.
- average : la moyenne.
Contraintes :
- Utiliser Rest Parameters.
- Utiliser reduce() pour calculer la somme.
- Ne pas utiliser Math.min() ni Math.max().
Exemple :
getStatistics(10, 20, 30, 40);
 */

// Solution :

function getStatistics(...numbers) {
  if (numbers.length === 0) {
    return { min: null, max: null, sum: 0, average: null };
  }

    const sum = numbers.reduce((acc, num) => acc + num, 0); 
    const average = sum / numbers.length;

    let min = numbers[0];
    let max = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] < min) min = numbers[i];
        if (numbers[i] > max) max = numbers[i];
    }

    return { min, max, sum, average };
}

// Test
console.log(getStatistics(10, 20, 30, 40)); // { min: 10, max: 40, sum: 100, average: 25 }

// Opitmisation avec reduce pour min et max

function getStatisticsOptimisation(...numbers) {
    if (numbers.length === 0) {
        return { min: null, max: null, sum: 0, average: null };
    }

    const stats = numbers.reduce((acc, num) => {
        acc.sum += num;

        if (num < acc.min) acc.min = num;
        if (num > acc.max) acc.max = num;

        return acc;
    }, {
        min: numbers[0],
        max: numbers[0],
        sum: 0
    });

    return {
        ...stats,
        average: stats.sum / numbers.length
    };
}
