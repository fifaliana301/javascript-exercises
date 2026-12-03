function closestToZero(listeTemp) {
    if(!listeTemp || listeTemp.length === 0) {
        return 0;
    }

    return listeTemp.reduce((closest, current) => {
        const distanceClosest = Math.abs(closest), distanceCurrent = Math.abs(current);
        return distanceCurrent < distanceClosest || (distanceCurrent === distanceClosest && current > closest) ? current : closest;
    })
}

closestToZero([]); // 0
closestToZero([7, -10, 13, 8, 4, -7.2, -12, -3.7, 3.5, -9.6, 6.5, -1.7, -6.2, 7]); // -1.7
closestToZero([-5, 5]); // 5
closestToZero([5, -5]); // 5
closestToZero([-2, -1, -3]); // -1


/** Logique de la fonction`closestToZero` :
1. Vérifie si la liste est vide ou nulle. Si c'est le cas, retourne 0. 
   c-a-d Tableau vide (ou null/undefined) : on renvoie 0
2. Utilise la méthode `reduce` pour parcourir chaque élément de la liste.
   - reduce parcourt le tableau en gardant le meilleur candidat (closet) a chaque iteration)
   - sans valeur initiale : closest démarre au 1er élément
3. Pour chaque élément `current`, calcule la distance absolue par rapport à zéro pour `closest` et `current`.
   - distanceCurrent = distance de current à zéro (la nouvelle température).
   - distanceClosest = distance de closest à zéro (le meilleur actuel).
4. Compare les distances :
   - Si `current` est plus proche de zéro que `closest`, retourne `current`. 
   - Si les deux sont à la même distance de zéro, retourne le nombre positif (si `current` est positif, il sera choisi).
5. Retourne le nombre le plus proche de zéro après avoir parcouru toute la liste.
 * */ 

/* Trace avec [7, -10, -1.7, 1.7] :
| Tour   | closest  | current | distanceClosest | distanceCurrent | Résultat                                      |
| départ | 7        |         |                 |                 |                                               |
| 1      | 7        | -10     | 7               |             10  | 10 < 7 ? non → reste **7**                    |
| 2      | 7        | -1.7    | 7               |             1.7 | 1.7 < 7 ? oui → **-1.7**                      |
| 3      | -1.7     | 1.7     | 1.7             |             1.7 | égalité et 1.7 > -1.7 → **1.7**               |

*/


// Version « débutant » des deux lignes ensemble

const distanceCurrent = Math.abs(current);
const distanceClosest = Math.abs(closest);

if (distanceCurrent < distanceClosest) {
  return current;                       // plus proche de 0
}
if (distanceCurrent === distanceClosest && current > closest) {
  return current;                       // même distance, mais current est positif
}
return closest;                      // sinon on ne change rien

// le syxtanxe const distanceClosest = Math.abs(closest), distanceCurrent = Math.abs(current); peux s'ecire aussi

const distanceClose = Math.abs(closest);
const distanceCurr = Math.abs(current);


/** Pour ce code, return distanceCurrent < distanceClosest || (distanceCurrent === distanceClosest && current > closest) ? current : closest;
 *  on peut lire:
 * || (OU)	combine les deux conditions : « cas 1 ou cas 2 »
   ? : (ternaire)	remplace le if/else : « si vrai → current, sinon → closest »
 * */ 


/** Explication 
  if (A) { return current; }
  if (B) { return current; }
  return closest;

  devient
  if (A || B) { return current; }
  return closest;

  Puis le if/else se compacte en ternaire :

  return (A || B) ? current : closest;
 */