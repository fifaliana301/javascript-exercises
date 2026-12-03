// Les objets sont des collections de paires clé-valeur qui stockent des données associées

// Without objects
let name = "John";
let age = 25;

// With objects — organized
let person = { name: "John", age: 25 };

// Création d'objets

let persons = { name: "John", age: 25, city: "NYC" , code: 301};
let empty = {};

// Accès aux propriétés

person.name;     // dot notation — "John"
person["age"];   // bracket notation — 25

// Conseil : Utilisez la notation pointée pour les touches statiques. Utilisez la notation entre crochets pour les touches dynamiques.

// Ajout et modification

persons.age = 29;     // add
persons.name = "Jonathane"; // modify

// Suppression de propriétés
delete persons.code

// Vérification des propriétés
"name" in person;              // true
person.hasOwnProperty("name"); // true

// Itération sur les objets

Object.keys(persons);    // ["name", "age"]
Object.values(persons);  // ["John", 25]
Object.entries(persons); // [["name", "John"], ["age", 25]]

for (let [key, val] of Object.entries(persons)) {
  console.log(`${key}: ${val}`);
}

console.log(persons)
console.log("name" in persons)
console.log(person.hasOwnProperty("name"))
console.log((Object.keys(persons))); 
console.log((Object.values(persons))); 
console.log((Object.entries(persons))); 

let userProfile = {
  username: "john_doe",
  age: 25,
  address: { city: "NYC", state: "NY" },
  settings: { theme: "dark", notifications: true }
};

console.log(`City: ${userProfile.address.city}`);     // "NYC"
console.log(`Theme: ${userProfile.settings.theme}`);   // "dark"

// N'oubliez pas : privilégiez les nids peu profonds — les structures profondes sont difficiles à entretenir.


