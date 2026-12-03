// Exemples de déstructuration de tableaux et d'objets en JavaScript

// Tableau : affecter chaque élément à une variable
const fruits = ["pomme", "banane", "orange"];
const [premierFruit, deuxiemeFruit, troisiemeFruit] = fruits;

console.log(premierFruit); // "pomme"
console.log(deuxiemeFruit); // "banane"
console.log(troisiemeFruit); // "orange"

// Objet : extraire des propriétés par leur nom
const personne = {
	prenom: "Léa",
	nom: "Durand",
	age: 28,
};

const { prenom, nom, age } = personne;
console.log(`${prenom} ${nom} a ${age} ans.`);

// Renommer une propriété et fournir une valeur par défaut
const { prenom: firstName, ville = "Paris" } = personne;
console.log(firstName); // "Léa"
console.log(ville); // "Paris"
