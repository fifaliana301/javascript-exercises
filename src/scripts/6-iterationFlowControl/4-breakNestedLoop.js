outer: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (i === 1 && j === 1) break outer;
    console.log(`${i}, ${j}`);
  }
}
// Output: 0,0 0,1 0,2 1,0

// Cas pratique : trouver la première place libre dans une salle.
const salle = [
  ["occupée", "occupée", "occupée"],
  ["occupée", "libre", "libre"],
  ["libre", "occupée", "libre"],
];

function trouverPremierePlaceLibre(places) {
  let placeTrouvee = null;

  recherche: for (let rangee = 0; rangee < places.length; rangee++) {
    for (let siege = 0; siege < places[rangee].length; siege++) {
      if (places[rangee][siege] === "libre") {
        placeTrouvee = { rangee, siege };
        break recherche; // Quitte les deux boucles dès qu'une place est trouvée.
      }
    }
  }

  return placeTrouvee;
}

console.log(trouverPremierePlaceLibre(salle)); // { rangee: 1, siege: 1 }

