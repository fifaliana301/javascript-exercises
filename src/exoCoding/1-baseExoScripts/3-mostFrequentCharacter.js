
/**
 * Exercice — Trouver le caractère le plus fréquent
 *
 * Écrivez une fonction qui reçoit une chaîne et renvoie le caractère qui
 * apparaît le plus souvent, accompagné de son nombre d'occurrences. Si la
 * chaîne est vide, la fonction doit renvoyer `null`. En cas d'égalité, elle
 * doit renvoyer le premier caractère rencontré parmi ceux les plus fréquents.
 * Les caractères sont parcourus par points de code Unicode.
 *
 * Exemple : mostFrequentCharacter("banana") renvoie
 * { character: "a", count: 3 }.
 *
 * Logique : la première boucle lit la chaîne caractère par caractère et stocke
 * le nombre d'occurrences dans un objet. La seconde parcourt ces comptes et
 * conserve le caractère ayant le plus grand nombre. Comme le maximum n'est
 * remplacé que lorsqu'un compte est strictement supérieur, le premier caractère
 * rencontré est conservé en cas d'égalité.
 */

export function mostFrequentCharacter(text) {
  if (text.length === 0) return null;

  const frequencies = {};
  for (const character of text) {
    frequencies[character] = (frequencies[character] || 0) + 1;
  }

  let mostFrequent = null;
  let maxCount = 0;

  for (const character in frequencies) {
    if (Object.prototype.hasOwnProperty.call(frequencies, character)) {
      if (frequencies[character] > maxCount) {
        mostFrequent = character;
        maxCount = frequencies[character];
      }
    }
  }

  return { character: mostFrequent, count: maxCount };
}

/**
 * frequencies[character] = (frequencies[character] || 0) + 1;
 * Utilise le compte existant, ou 0 si le caractère apparaît pour la première fois,
 * puis ajoute 1 pour enregistrer cette occurrence.
 * for...in peut aussi parcourir des propriétés héritées. On ne traite donc
   que les caractères enregistrés directement dans frequencies.
   Appeler hasOwnProperty via Object.prototype évite un conflit si l'objet
   ne possède pas cette méthode (ou si elle a été redéfinie).

   frequencies[character] > maxCount
    Le maximum n'est remplacé que s'il est strictement supérieur :
    en cas d'égalité, le premier caractère rencontré reste choisi.
 */
