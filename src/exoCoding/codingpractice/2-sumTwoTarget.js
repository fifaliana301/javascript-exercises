export function towSumTarget(numbersArray = [], target){
    
    const seen = new Map();

    for (let i = 0; i < numbersArray.length; i++){
        const complement = target - numbersArray[i];
        if(seen.has(complement)) {
            return [seen.get(complement), i];
        }
        seen.set(numbersArray[i], i);
    }
    return [];
}

const numberArray = [4, 6, 2, 4, 8, 7, 9, 3];
let target = 7;

console.log(towSumTarget(numberArray,target)); // output [ 3, 7 ]


// Explication

// new Map<>() crée une structure clé → valeur. La clé est le nombre, la valeur son
// indice. Exemple : seen.set(2, 0) signifie « nombre 2 à l’indice 0 ».
// seen.has(complement) vérifie si ce nombre a déjà été rencontré. 
// Si oui, seen.get(complement) récupère son indice et on retourne les deux indices.
// seen.set(nums[i], i) enregistre le nombre courant après la recherche du complément : cet ordre
// empêche d’utiliser deux fois le même élément. return [] gère le cas sans solution.