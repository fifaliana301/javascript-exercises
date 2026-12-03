// Exercice 1 – Regrouper les utilisateurs par rôle
// Énoncé :

// Écrire une fonction groupByRole(users) qui regroupe les utilisateurs selon leur rôle.
// const users = [
//   { name: "Alice", role: "ADMIN" },
//   { name: "Bob", role: "USER" },
//   { name: "Charlie", role: "ADMIN" },
//   { name: "David", role: "USER" },
//   { name: "Emma", role: "MANAGER" }
// ];


// Résultat attendu :
// {
//   ADMIN: ["Alice", "Charlie"],
//   USER: ["Bob", "David"],
//   MANAGER: ["Emma"]
// }

// Exercice 2 – Vérifier la présence d'un utilisateur
// Énoncé :

// Écrire une fonction hasAdmin(users) qui vérifie si au moins un utilisateur possède le rôle ADMIN.

// Résultat attendu :
// hasAdmin(users);

// Exercice 3 – Vérifier si tous les produits sont disponibles
// Énoncé :

// Écrire une fonction areAllProductsAvailable(products) qui vérifie si tous les produits ont available: true.
// const products = [
//   { name: "Laptop", available: true },
//   { name: "Mouse", available: true },
//   { name: "Keyboard", available: false }
// ];


// Résultat attendu :
// areAllProductsAvailable(products);


// Exercice 4 – Vérifier les éléments communs
// Énoncé :

// Écrire une fonction hasCommonElement(arr1, arr2) qui retourne true si les deux tableaux possèdent au moins un élément commun.
// hasCommonElement([1, 2, 3], [4, 5, 3]); // true

// hasCommonElement([1, 2], [3, 4]); // false


// Contrainte : utiliser includes() et une autre méthode de tableau.

// Exercice 5 – Filtrer et calculer les meilleurs clients
// Défi entretien
//  Intermédiaire +


// Énoncé :

// On dispose d'une liste de clients et de leurs commandes.

// Écrire une fonction getTopCustomers(customers) qui retourne les clients dont le montant total des commandes est supérieur ou égal à 500 €.
// const customers = [
//   {
//     id: 1,
//     name: "Alice",
//     orders: [200, 300, 150]
//   },
//   {
//     id: 2,
//     name: "Bob",
//     orders: [100, 150]
//   },
//   {
//     id: 3,
//     name: "Charlie",
//     orders: [400, 200]
//   }
// ];


// Résultat attendu :
// [
//   { name: "Alice", total: 650 },
//   { name: "Charlie", total: 600 }
// ]

// Exercice 1
function groupByRole(users) {
	return users.reduce((groups, user) => {
		if (!groups[user.role]) {
			groups[user.role] = [];
		}
		groups[user.role].push(user.name);
		return groups;
	}, {});
}

// Exercice 2
function hasAdmin(users) {
	return users.some((user) => user.role === "ADMIN");
}

// Exercice 3
function areAllProductsAvailable(products) {
	return products.every((product) => product.available === true);
}

// Exercice 4
function hasCommonElement(arr1, arr2) {
	return arr1.some((element) => arr2.includes(element));
}

// Exercice 5
function getTopCustomers(customers) {
	return customers
		.map((customer) => ({
			name: customer.name,
			total: customer.orders.reduce((sum, order) => sum + order, 0),
		}))
		.filter((customer) => customer.total >= 500);
}

