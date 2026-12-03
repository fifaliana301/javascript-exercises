import { compare } from "./comparaison.js";
import { calculate } from "./operation.js";

// Operations
console.log(calculate(10, "+", 5));  
console.log(calculate(10, "-", 3));  
console.log(calculate(10, "*", 2));  
console.log(calculate(10, "/", 4));  
console.log(calculate(10, "++"));    
console.log(calculate(10, "--")); ;   
  

// operateur
console.log(compare(10, "==", 10));   // true
console.log(compare(10, "===", "10")); // false
console.log(compare(10, ">", 5));     // true
console.log(compare(10, "<", 5));     // false
console.log(compare(10, ">=", 10));   // true
console.log(compare(10, "<=", 5));    // false

// AND — both must be true
true && false   // false

// OR — at least one must be true
true || false   // true

// NOT — inverts value
!true           // false

// Nullish coalescing — uses right if null/undefined
null ?? "default"      // "default"
0 ?? "default"         // 0 (not null/undefined)

// Operateur ternaire
// Format :condition ? valueIfTrue : valueIfFalse

let age = 18;
let status = age >= 18 ? "Adult" : "Minor";

console.log(status);
