// creating Arrays

let empty = [];
let numbers = [1, 2, 3, 4, 5];
let fruits = ["apple", "banana", "orange"];
let mixed = [1, "hello", true, null];

// accessing elements
console.log(fruits[0]); // "apple"
console.log(fruits[1]); // "banana"
// modifying elements
fruits[1] = "grape";
console.log(fruits); // ["apple", "grape", "orange"]

// array length
console.log(fruits.length); // 3

// getting the last element
console.log(fruits[fruits.length - 1]); // "orange"

// adding elements
fruits.push("kiwi");

console.log(fruits); // ["apple", "grape", "orange", "kiwi"]

// unshifting elements
fruits.unshift("mango");
console.log(fruits); // ["mango", "apple", "grape", "orange", "kiwi"]

// removing elements
fruits.pop(); // removes "kiwi"
console.log(fruits); // ["mango", "apple", "grape", "orange"]

// removing first element
fruits.shift(); // removes "mango"
console.log(fruits); // ["apple", "grape", "orange"]


