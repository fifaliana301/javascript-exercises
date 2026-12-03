// flatMap Cartographie et aplatit en une seule étape — remplace map().flat():

let words = ["hello", "world"];
let chars = words.flatMap((word) => word.split(""));
// ["h", "e", "l", "l", "o", "w", "o", "r", "l", "d"]

// Conseil : N'aplanit qu'une seule couche de profondeur.

// réduire pour les opérations complexes

let students = [
  { name: "Alice", scores: [90, 85, 95] },
  { name: "Bob", scores: [80, 75, 85] }
];

let averages = students.map((s) => ({
  ...s,
  average: Math.round(s.scores.reduce((sum, score) => sum + score, 0) / s.scores.length)
}));

// findLast Renvoie le dernier élément correspondant

let numbers = [1, 2, 3, 4, 5, 3];
numbers.findLast((n) => n === 3); // 3 (last occurrence)

// Méthode at() Accepte les indices négatifs pour un accès facile depuis l'extrémité 

let arr = [1, 2, 3, 4, 5];
arr.at(-1); // 5
arr.at(-2); // 4

// Object.groupBy Regroupe les éléments d'un tableau par une clé 

let users = [
  { id: 1, name: "Alice", department: "Engineering" },
  { id: 2, name: "Bob", department: "Marketing" },
  { id: 3, name: "Charlie", department: "Engineering" }
];

let groupedUsers = Object.groupBy(users, (user) => user.department);
console.log(groupedUsers);
// {
//   Engineering: [
//     { id: 1, name: "Alice", department: "Engineering" },
//     { id: 3, name: "Charlie", department: "Engineering" }
//   ],
//   Marketing: [
//     { id: 2, name: "Bob", department: "Marketing" }
//   ]
// }