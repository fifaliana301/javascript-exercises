// boucle for

for (let i = 0; i < 5; i++) {
    console.log(i);
}
// Output: 0, 1, 2, 3, 4

// Initialisation ( let i = 0) — s'exécute une seule fois au démarrage
// Condition ( i < 5) — vérifiée avant chaque itération
// Mise à jour ( i++) — s'exécute après chaque itération

// while Boucle

// À utiliser lorsque vous ne savez pas combien de fois itérer :

let i = 0;
while(i < 5) {
    console.log(i);
}

//La condition est vérifiée avant chaque itération.

// do...while Boucle

do {
    console.log(i);
    i++;

} while(i < 5)

// Conseil : Idéal pour les menus qui doivent s'afficher au moins une fois.  

// break et continue
// break — exit loop immediately
for (let i = 0; i < 10; i++){
    if (i === 5) break;
    console.log(i) ; // 0, 1, 2, 3, 4
}

// continue — skip to next iteration
for (let i = 0; i < 10; i++){
    if (i % 2 !== 0) continue;
    console.log(i); // 0, 2, 4, 6, 8
}

// Boucles imbriquées

for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= 5; j++) {
    row += `${i * j}\t`;
  }
  console.log(row);
}

// Exemple complet : FizzBuzz

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// Exemple complet : Trouver la valeur

let numbers = [3, 7, 1, 9, 4, 2, 8];
let target = 9;
let found = false;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] === target) {
    console.log(`Found ${target} at index ${i}`);
    found = true;
    break;
  }
}



