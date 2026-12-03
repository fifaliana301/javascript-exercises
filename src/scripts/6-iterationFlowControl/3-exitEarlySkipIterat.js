let numbers = [1, 2, 3, 4, 5];

for (let num of numbers) {
  if (num === 3) {
    console.log("Found 3!");
    break;
  }
}
// Output: 1, 2, Found 3!

for (let i = 0; i < 10; i++) {
  if (i % 2 !== 0) continue;
  console.log(i);  // 0, 2, 4, 6, 8
}

function exitEarlySkipIteration(arr) {
  const processedNumbers = [];

  for (let num of arr) {
    if (num === 3) {
      console.log("Found 3!");
      break;
    }
    if (num % 2 !== 0) continue;
    processedNumbers.push(num);
  }

  return processedNumbers;
}

// Exercise: skip odd numbers and stop before processing 3.
console.log(exitEarlySkipIteration(numbers)); // [2]

// Exercice : parcours les nombres, ignore les nombres impairs avec continue,
// puis arrête la boucle dès que tu rencontres 0 avec break.
function collectEvenNumbersBeforeZero(arr) {
  const evenNumbers = [];

  for (const num of arr) {
    if (num === 0) break;
    if (num % 2 !== 0) continue;
    evenNumbers.push(num);
  }

  return evenNumbers;
}

console.log(collectEvenNumbersBeforeZero([2, 5, 8, 3, 0, 10])); // [2, 8]

