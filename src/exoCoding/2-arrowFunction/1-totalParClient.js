// Exercices avancés (à réaliser avec des fonctions fléchées et les méthodes
// de tableau, sans boucle ni mutation des données d'origine) :
// 5. À partir d'un tableau de commandes { client, total }, calculer le total
//    dépensé par chaque client et renvoyer un objet récapitulatif.


const data = [
    { client: "Alice", total: 25 },
    { client: "Bob", total: 40 },
    { client: "Alice", total: 15 },
]

// { Alice: 40, Bob: 40 }


export const totalParClient = (commandes) => 
    commandes.reduce((totaux, {client, total})=> {
        if (typeof total === "number" && Number.isFinite(total)) {
            totaux[client] = (totaux[client] ?? 0) + total;
        }
        return totaux;
    }, {});

