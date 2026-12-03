// Exercice : trouver le premier élément répété dans un tableau.
// Parcourez le tableau de gauche à droite et renvoyez le premier élément
// dont une occurrence a déjà été rencontrée. S'il n'y a aucun doublon,
// renvoyez null.
// Exemples : ["a", "b", "a"] renvoie "a" ; [1, 2, 3] renvoie null.

export function findFirstDuplicate(arr) {
  
  const seen = new Set();

  for (const item of arr) {
    if (seen.has(item)) {
      return item;
    }
    seen.add(item);
  }

  // Aucun élément répété n'a été trouvé.
  return null;
}

// Exemple d'utilisation :
console.log(findFirstDuplicate(["a", "b", "a"])); // "a"
console.log(findFirstDuplicate([1, 2, 3])); // null

// Logique est simple : on utilise un Set pour suivre les éléments déjà rencontrés. 
// Lorsqu'on parcourt le tableau, si un élément est déjà dans le Set, 
// c'est le premier doublon et on le renvoie. Sinon, on l'ajoute au Set pour continuer la recherche. 
// Si aucun doublon n'est trouvé après avoir parcouru tout le tableau, on renvoie null.

// has(item) vérifie si cette valeur est déjà dans le Set.
// Si oui, on a trouvé sa première répétition et on la renvoie.
// Sinon, add(item) ajoute la valeur au Set pour la suite du parcours.
