let name = "Jonthane"
let city = "Fianarantsoa"
let age = 29
let price = 10;
let quantity = 3;
let items = ["apple", "banana", "orange"];

// Ol Way
let message = "hello, " + age + "!"

// temlate literal
let info = `You are ${age} years old.`;
let next = `Next year you'll be ${age + 1}.\n`;


console.log(info);
console.log(next);

// Chaine multilignes

// old way

let msg = "Line1 \nLine2\nLine3"

// Template literal
let msg1 = `
Name : ${name}
Age : $ {age}
City: ${city}
---------------
`;

console.log("chaine multiligne\n", msg1);

// Expressions dans `${}`

let total = `Total: $${price * quantity}`;
let list = `Fruits: ${items.join(", ")}`;

console.log("Expressions dans `${}`", total);
console.log("Expressions dans `${}`", list);

// Générer du HTML

let html = `<ul>
${items.map(item => `  <li>${item}</li>`).join("\n")}
</ul>`;

console.log(html)

