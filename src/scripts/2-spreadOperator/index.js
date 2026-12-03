import { arrayOperation } from "./arrayOperation.js";
import { addProduct } from "./exoAddNewCartProduct.js";
import { objectOperation } from "./objectOperation.js";



// array Operation
console.log(arrayOperation([1, 2, 3], [], "copy"));
// [1, 2, 3]

console.log(arrayOperation([1, 2, 3], [4, 5], "merge"));
// [1, 2, 3, 4, 5]

console.log(arrayOperation([1, 2, 3], [4, 5], "start"));
// [4, 5, 1, 2, 3]


// Objet operation
const user = { name: "John", age: 25 };
const info = { city: "Paris", age: 30 };

console.log(objectOperation(user, {}, "copy"));
// { name: "John", age: 25 }

console.log(objectOperation(user, info, "merge"));
// { name: "John", age: 30, city: "Paris" }

