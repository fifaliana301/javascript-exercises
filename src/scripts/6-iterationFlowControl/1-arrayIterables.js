// lecons
// for...of— Tableaux et itérables
// La méthode la plus simple pour parcourir les tableaux
// Fonctionne avec les tableaux, les chaînes de caractères, les Maps, les Sets et tout objet itérable

let fruits = ["apple", "banana", "orange"];

for (let fruit of fruits) {
  console.log(fruit);
}
// Output: apple, banana, orange

export function iterateArray(arr) {
  for (let item of arr) {
    console.log(item);
  }
}





