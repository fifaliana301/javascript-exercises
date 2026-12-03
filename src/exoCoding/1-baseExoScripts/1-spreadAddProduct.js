// Énoncé : Ajouter un produit dans un panier
// Imagine que tu développes une application e-commerce.

// Tu disposes d'un panier contenant plusieurs produits. 
// Tu dois créer une fonction addProduct() qui permet d'ajouter un nouveau produit au panier.

// Données initiales :

// const cart = [
//     { id: 1, name: "Clavier", price: 50 },
//     { id: 2, name: "Souris", price: 20 }
// ];

// Appel de la fonction :

// addProduct(cart, {
//     id: 3,
//     name: "Écran",
//     price: 150
// });


// Résultat attendu :
// [
//     { id: 1, name: "Clavier", price: 50 },
//     { id: 2, name: "Souris", price: 20 },
//     { id: 3, name: "Écran", price: 150 }
// ]

export function addProduct(cart, product) {
    const newproduct = [...cart, ...product];
    return newproduct;
}

const cart = [
    { id: 1, name: "Clavier", price: 50 },
    { id: 2, name: "Souris", price: 20 }
];

const newProduct = [
    { id: 4, name: "Cable", price: 50 },
    { id: 4, name: "Prise", price: 20 }
]
// const newProduct = {
//     id: 3,
//     name: "Écran",
//     price: 150
// };

const newCart = addProduct(cart, newProduct);

console.log(newCart);