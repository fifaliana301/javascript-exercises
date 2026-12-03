let text = "Hello World";
let vowels = "aeiouAEIOU";
let count = 0;

for (let char of text) {
  if (vowels.includes(char)) {
    count++;
  }
}

console.log(`Vowels: ${count}`);  // 3