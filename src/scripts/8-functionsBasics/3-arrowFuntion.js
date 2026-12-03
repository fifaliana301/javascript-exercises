// Traditional
let add = function(a, b) { 
     return a + b; 
};

// Arrow
let addArrow = (a, b) => a + b;

// Exercice d'entretien : écrivez une fonction fléchée qui reçoit un tableau
// d'éléments et renvoie un nouveau tableau contenant uniquement les prénoms
// de plus de 5 caractères, en majuscules. Utilisez les méthodes de tableau,
// sans boucle ni mutation du tableau d'origine.
//
// Autres idées d'exercices :
// - Filtrer les mots qui commencent par une voyelle.
// - Extraire les noms des utilisateurs d'un tableau d'objets.
// - Trier des villes par ordre alphabétique.

// 1. Garder les prénoms de plus de 5 caractères et les mettre en majuscules.
const filterLongFirstNames = (firstNames) =>
     firstNames
          .filter((name) => name.length > 5)
          .map((name) => name.toUpperCase());

// 2. Garder les mots qui commencent par une voyelle.
const filterWordsStartingWithVowel = (words) =>
     words.filter((word) => /^[aeiouyàâäéèêëîïôöùûü]/i.test(word));

// 3. Extraire les noms d'un tableau d'utilisateurs.
const extractUserNames = (users) => users.map((user) => user.name);

// 4. Trier les villes par ordre alphabétique sans modifier le tableau d'origine.
const sortCities = (cities) => [...cities].sort((a, b) => a.localeCompare(b));

// Exemples d'exécution
console.log(filterLongFirstNames(["Alice", "Jonathan", "Émilie", "Thomas"]));
// ["JONATHAN", "ÉMILIE"]

console.log(filterWordsStartingWithVowel(["orange", "banane", "abricot", "kiwi"]));
// ["orange", "abricot"]

console.log(extractUserNames([{ name: "Alice" }, { name: "Thomas" }]));
// ["Alice", "Thomas"]

const cities = ["Montréal", "Paris", "Amsterdam"];
console.log(sortCities(cities));
// ["Amsterdam", "Montréal", "Paris"]
console.log(cities); // Le tableau d'origine reste inchangé.


// 7. Aplatir un tableau de tableaux, supprimer les doublons, puis trier les
//    valeurs obtenues par ordre croissant.
// 8. Trouver les trois étudiants ayant les meilleures moyennes à partir d'un
//    tableau d'objets { nom, notes }, en ignorant les notes non numériques.
// 9. Transformer une liste de transactions en solde courant, en ignorant les
//    transactions annulées et en conservant uniquement les montants valides.



// 7. Aplatir, supprimer les doublons, puis trier les nombres.
const valeursUniquesTriees = (tableaux) =>
     [...new Set(tableaux.flat())].sort((a, b) => a - b);

// 8. Calculer les moyennes en ignorant les notes non numériques et renvoyer
//    les trois meilleures. Les étudiants sans note valide sont ignorés.
const troisMeilleursEtudiants = (etudiants) =>
     etudiants
          .map(({ nom, notes }) => {
               const notesValides = notes.filter(
                    (note) => typeof note === "number" && Number.isFinite(note)
               );
               return {
                    nom,
                    moyenne: notesValides.length
                         ? notesValides.reduce((somme, note) => somme + note, 0) /
                           notesValides.length
                         : null,
               };
          })
          .filter(({ moyenne }) => moyenne !== null)
          .sort((a, b) => b.moyenne - a.moyenne)
          .slice(0, 3);

// 9. Additionner les montants valides des transactions non annulées.
const calculerSolde = (transactions) =>
     transactions
          .filter(
               ({ montant, annulee }) =>
                    !annulee && typeof montant === "number" && Number.isFinite(montant)
          )
          .reduce((solde, { montant }) => solde + montant, 0);

// Exemples d'exécution des exercices avancés



console.log(valeursUniquesTriees([[3, 1], [2, 3], [5, 1]]));
// [1, 2, 3, 5]

console.log(
     troisMeilleursEtudiants([
          { nom: "Alice", notes: [18, 16, "absente"] },
          { nom: "Bob", notes: [14, 15] },
          { nom: "Chloé", notes: [19, 18] },
          { nom: "David", notes: [17, 16] },
     ])
);
// [{ nom: "Chloé", moyenne: 18.5 }, { nom: "Alice", moyenne: 17 },
//  { nom: "David", moyenne: 16.5 }]

console.log(
     calculerSolde([
          { montant: 100, annulee: false },
          { montant: -20, annulee: false },
          { montant: 50, annulee: true },
          { montant: "invalid", annulee: false },
     ])
);
// 80





