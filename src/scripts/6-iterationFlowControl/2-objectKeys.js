
// lecons
// for...in— Clés d'objet
// Utilisé spécifiquement pour itérer sur les propriétés d'un objet 
// N'oubliez pas : utilisez-le hasOwnPropertypour éviter les propriétés de prototype héritée


let person = { name: "John", age: 25, city: "NYC" };

for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}
// name: John, age: 25, city: NYC

export function iterateObjectKeys(obj) {
  for (let key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      console.log(`${key}: ${obj[key]}`);
    }
  }
}
