// 6. Regrouper un tableau de produits { nom, catégorie, prix } par catégorie.


export const regrouperProduitsParCategorie = (produits) => 
    produits.reduce((groupes, produit) => {
        (groupes[produit.catégorie] ??= []).push(produit)
        return groupes
    }, {})


const data = [
          { nom: "Pomme", catégorie: "Fruits", prix: 2 },
          { nom: "Carotte", catégorie: "Légumes", prix: 1 },
          { nom: "Poire", catégorie: "Fruits", prix: 3 },
          { nom: "Mange", catégorie: "Fruits", prix: 2 },
          { nom: "Brocolli", catégorie: "Légumes", prix: 3 },
     ]

console.log(regrouperProduitsParCategorie(data));

// output

// {
//   Fruits: [
//     { nom: 'Pomme', 'catégorie': 'Fruits', prix: 2 },
//     { nom: 'Poire', 'catégorie': 'Fruits', prix: 3 },
//     { nom: 'Mange', 'catégorie': 'Fruits', prix: 2 }
//   ],
//   'Légumes': [
//     { nom: 'Carotte', 'catégorie': 'Légumes', prix: 1 },
//     { nom: 'Brocolli', 'catégorie': 'Légumes', prix: 3 }
//   ]
// }