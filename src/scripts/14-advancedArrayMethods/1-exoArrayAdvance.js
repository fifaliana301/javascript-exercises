

// Énoncé :
// Vous disposez d’un tableau de transactions. Chaque transaction contient :

// un identifiant
// un type : "income" ou "expense"
// un montant
// Votre mission est de :

// Regrouper les transactions par type
// Calculer le total des montants pour chaque type
// Afficher le résultat sous forme d’objet

let transactions = [
  { id: 1, type: "income", amount: 100 },
  { id: 2, type: "expense", amount: 50 },
  { id: 3, type: "income", amount: 200 }
];

let totals = Object.groupBy(transactions, (t) => t.type);
let summary = Object.fromEntries(
  Object.entries(totals).map(([type, items]) => [
    type, items.reduce((sum, t) => sum + t.amount, 0)
  ])
);

console.log(summary); // { income: 300, expense: 50 }

// Exemple complet : Aplatir des données imbriquées

let departments = [
  { name: "Engineering", employees: ["Alice", "Bob"] },
  { name: "Marketing", employees: ["Charlie"] }
];

let allEmployees = departments.flatMap((dept) => dept.employees);
// ["Alice", "Bob", "Charlie"]

