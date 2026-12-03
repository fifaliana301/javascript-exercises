// scope : La portée détermine où les variables sont accessibles. 
// Closure :Les fermetures permettent aux fonctions de se souvenir de leur environnement de création.

let globalVar = "I am global";

function example() {
  let localVar = "I am local";
  console.log(globalVar); // accessible
  console.log(localVar);  // accessible
}

example();
// console.log(localVar); // Error

// Portée fonctionnelle (var) vs portée de bloc (let / const)
function compareScopes() {
  if (true) {
    var functionScoped = "Accessible dans toute la fonction";
    let blockScoped = "Accessible uniquement dans ce bloc";
    console.log(blockScoped); // accessible dans le bloc
  }

  console.log(functionScoped); // accessible dans toute la fonction
  // console.log(blockScoped); // ReferenceError : hors du bloc
}

compareScopes();

// Conseil : Utilisez toujours « letet » constau lieu de var« . »

