function solve(robotPosition, boxCounts, hasBoxInClaw) {
    const stackCount = boxCounts.length;
    const totalBoxes = boxCounts.reduce((sum, boxCount) => sum + boxCount, 0) + (hasBoxInClaw ? 1 : 0);
    const baseTarget = Math.floor(totalBoxes / stackCount);
    const extraBoxes = totalBoxes % stackCount;

    // objectif par pile : l'excès va de gauche à droite
    const targetCounts = boxCounts.map((_, stackIndex) => baseTarget + (stackIndex < extraBoxes ? 1 : 0));

    // trouve la pile la plus proche qui vérifie la condition
    function findNearestStack(condition) {
        let closestStack = -1;
        for (let stackIndex = 0; stackIndex < stackCount; stackIndex++) {
            if (condition(stackIndex) && (closestStack === -1 || Math.abs(stackIndex - robotPosition) < Math.abs(closestStack - robotPosition))) {
                closestStack = stackIndex;
            }
        }
        return closestStack;
    }

    let destinationStack;
    if (hasBoxInClaw) {
        destinationStack = findNearestStack(stackIndex => boxCounts[stackIndex] < targetCounts[stackIndex]);
        if (destinationStack === -1) destinationStack = robotPosition; // sécurité
        if (destinationStack === robotPosition) return 'PLACE';
    } else {
        destinationStack = findNearestStack(stackIndex => boxCounts[stackIndex] > targetCounts[stackIndex]);
        if (destinationStack === -1) return '';      // tout est en place
        if (destinationStack === robotPosition) return 'PICK';
    }

    return destinationStack > robotPosition ? 'RIGHT' : 'LEFT';
}

// Exemples de test : chaque appel affiche la prochaine action du robot.
const exemples = [
    { robotPosition: 0, boxCounts: [4, 0, 2], hasBoxInClaw: false },
    { robotPosition: 2, boxCounts: [4, 0, 2], hasBoxInClaw: true },
    { robotPosition: 1, boxCounts: [3, 4, 5, 1], hasBoxInClaw: false },
    { robotPosition: 3, boxCounts: [3, 4, 5, 1], hasBoxInClaw: true },
    { robotPosition: 0, boxCounts: [1, 0, 0, 5, 2], hasBoxInClaw: false },
    { robotPosition: 4, boxCounts: [2, 2, 2, 2, 2], hasBoxInClaw: false },
];

exemples.forEach(({ robotPosition, boxCounts, hasBoxInClaw }) => {
    console.log(
        `Robot: ${robotPosition}, piles: [${boxCounts}], pince pleine: ${hasBoxInClaw} ->`,
        solve(robotPosition, boxCounts, hasBoxInClaw)
    );
});

/*
LOGIQUE DE L'ALGORITHME

L'objectif est de répartir équitablement toutes les boîtes entre les piles.
Une boîte déjà dans la pince est incluse dans le total. Chaque pile reçoit
la même quantité de base ; les boîtes restantes sont attribuées aux piles
de gauche à droite. À chaque appel, l'algorithme choisit la pile la plus
proche qui doit recevoir une boîte ou qui a un surplus, puis renvoie une
seule action : se déplacer, prendre une boîte ou la déposer.

EXPLICATION LIGNE PAR LIGNE DE `solve`

1. `function solve(...)` déclare la fonction avec la position du robot,
   les quantités de boîtes et l'état de sa pince.
2. `stackCount` mémorise le nombre de piles.
3. `totalBoxes` additionne les boîtes des piles et ajoute celle de la pince
   si elle est pleine. 
   `Partie A : boxCounts.reduce((sum, boxCount) => sum + boxCount, 0)`
   reduce parcourt le tableau et additionne tout. sum est le total accumulé (il commence à 0, le dernier argument) et boxCount est l'élément courant.
   Exemple boxCounts = [5, 0, 1, 2] : bras vide, donc totalBoxes = 8 + 0 = 8.
   `Partie B : + (hasBoxInClaw ? 1 : 0)`
    Ternaire : bras plein = +1, bras vide = +0.
    La boîte tenue n'est sur aucune pile, mais elle existe.
    Sans ce +1, l'objectif serait faux.

4. `baseTarget` calcule le nombre de boîtes que chaque pile reçoit au minimum. Math.floor supprime la partie décimale, Exemple : 8 / 4 = 2.
5. `extraBoxes` calcule le nombre de boîtes restantes après ce partage.
6. `targetCounts` définit l'objectif de chaque pile ; les premières piles
   reçoivent une boîte supplémentaire jusqu'à épuisement du reste.
   
7. `findNearestStack(condition)` déclare une fonction auxiliaire qui cherche
   la pile la plus proche répondant à une condition.
8. `closestStack = -1` signifie qu'aucune pile convenable n'a encore été trouvée.
9. La boucle `for` examine les piles une par une.
10. Le `if` vérifie la condition et compare la distance au robot. Il conserve
    la pile la plus proche ; en cas d'égalité, il garde celle rencontrée en premier.
11. `return closestStack` renvoie son indice, ou `-1` si aucune pile ne convient.
12. `destinationStack` va contenir l'indice de la pile choisie.
13. Si la pince est pleine, la recherche sélectionne une pile qui a moins de
    boîtes que son objectif.
14. Si aucune pile ne manque de boîte, la position actuelle devient une
    destination de secours.
15. Si le robot est déjà à destination, il renvoie `PLACE` pour déposer la boîte.
16. Si la pince est vide, la recherche sélectionne une pile qui a plus de
    boîtes que son objectif.
17. S'il n'existe aucun surplus, `''` indique que la répartition est terminée.
18. Si le robot est déjà sur la pile en surplus, il renvoie `PICK` pour prendre
    une boîte.
19. Sinon, la comparaison des indices renvoie `RIGHT` ou `LEFT` pour avancer
    d'une position vers la pile choisie.

EXPLICATION DES EXEMPLES ET DE L'AFFICHAGE

20. `exemples` est un tableau de configurations de départ : position du robot,
    contenu des piles et état de la pince.
21. `forEach` parcourt chaque configuration ; la déstructuration récupère ses
    trois propriétés.
22. `console.log` affiche la configuration et le résultat de `solve`.
    Le résultat est uniquement la prochaine action : après l'avoir exécutée,
    il faut rappeler `solve` avec le nouvel état pour obtenir l'action suivante.
*/


