// Exercice d'entretien — Niveau intermédiaire
// Créez un objet `commande` qui représente une commande avec :
// - une propriété `prixInitial`;
// - une propriété `prixFinal`, initialement égale à `prixInitial`;
// - une méthode `appliquerReduction(pourcentage)` qui soustrait du prix final
//   le pourcentage demandé et retourne `this` afin de permettre le chaînage;
// - une méthode `ajouterTaxe(pourcentage)` qui ajoute au prix final le pourcentage demandé
//   et retourne `this` afin de permettre le chaînage;
// - une méthode `getPrixFinal()` qui retourne le prix final arrondi à deux décimales.
//
// 1. Implémentez l'objet.
// 2. Testez-le avec une chaîne de méthodes : une réduction de 20 %, puis une taxe de 10 %.
// 3. Expliquez pourquoi `this` permet le chaînage et quelle valeur il prend ici.

const commande = {
	prixInitial: 100,
	prixFinal: 100,

	appliquerReduction(pourcentage) {
		this.prixFinal *= 1 - pourcentage / 100;
		return this;
	},

	ajouterTaxe(pourcentage) {
		this.prixFinal *= 1 + pourcentage / 100;
		return this;
	},

	getPrixFinal() {
		return Math.round((this.prixFinal + Number.EPSILON) * 100) / 100;
	},
};

const prixFinal = commande
	.appliquerReduction(20)
	.ajouterTaxe(10)
	.getPrixFinal();

console.log(prixFinal); // 88

// Chaque méthode modifie l'objet puis retourne `this`, qui désigne ici
// l'objet `commande`. On peut donc appeler la méthode suivante sur cet objet.