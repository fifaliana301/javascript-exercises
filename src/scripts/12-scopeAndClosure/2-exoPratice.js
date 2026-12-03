// Exercice 1 Créer une fonction bancaire
// Cas pratique Backend
// Énoncé :

// Écrire une fonction createBankAccount(initialBalance) qui permet de gérer un solde bancaire.

// La fonction doit retourner un objet avec trois méthodes :
// - deposit(amount) : ajouter de l'argent.
// - withdraw(amount) : retirer de l'argent si le solde est suffisant.
// - getBalance() : consulter le solde.
// Contraintes :
// - Utiliser Closure pour protéger la variable balance.
// - Le solde ne doit pas être accessible directement depuis l'extérieur.
// - Refuser les retraits supérieurs au solde disponible.
// Exemple :

// const account = createBankAccount(100);

// account.deposit(50);
// console.log(account.getBalance()); // 150

// account.withdraw(30);
// console.log(account.getBalance()); // 120

// account.withdraw(200);
// console.log(account.getBalance()); // 120

// Exercice 2 – Générateur d'identifiants uniques
// Énoncé :

// Écrire une fonction createIdGenerator(prefix) qui retourne une fonction générant des identifiants uniques à chaque appel.

// Contraintes :
// - Utiliser Closure.
// - Le compteur doit être privé.
// - Chaque identifiant doit contenir le préfixe et un numéro incrémenté.
// Exemples :
// const userId = createIdGenerator("USER");

// console.log(userId()); // USER-1
// console.log(userId()); // USER-2
// console.log(userId()); // USER-3

// const orderId = createIdGenerator("ORDER");

// console.log(orderId()); // ORDER-1


// Exercice 3 – Fonction avec limite d'appels
// Énoncé :

// Écrire une fonction limitCalls(fn, maxCalls) qui accepte une fonction et limite le nombre de fois où elle peut être exécutée.

// Contraintes :
// - Utiliser Closure pour conserver le nombre d'appels.
// - Une fois la limite atteinte, ne plus exécuter la fonction.
// - Retourner undefined lorsque la limite est dépassée.
// Exemple :
// function sayHello() {
//     return "Hello!";
// }

// const limitedHello = limitCalls(sayHello, 2);

// console.log(limitedHello()); // "Hello!"
// console.log(limitedHello()); // "Hello!"
// console.log(limitedHello()); // undefined

// Exercice 4 – Créer un filtre dynamique
// Énoncé :

// Écrire une fonction createFilter(min) qui retourne une fonction permettant de filtrer les nombres supérieurs ou égaux à min.

// Contraintes :
// - Utiliser Closure.
// - Le seuil min doit être conservé dans l'environnement lexical.
// Exemple :
// const filterAdults = createFilter(18);

// console.log([12, 18, 25, 16, 30].filter(filterAdults));

// // [18, 25, 30]

// Exercice 5 – Cache avec expiration (TTL)
// Difficile
// Énoncé :

// Créer une fonction createCache(ttl) qui retourne un objet permettant de stocker temporairement des données.

// Méthodes attendues :
// - set(key, value) : stocker une valeur.
// - get(key) : récupérer une valeur si elle n'est pas expirée.
// - has(key) : vérifier si une clé existe et n'est pas expirée.
// - delete(key) : supprimer une clé.
// Contraintes :
// - Utiliser Closure pour protéger le cache.
// - Une donnée expire après ttl millisecondes.
// - Utiliser Map pour stocker les données.
// Exemple :
// const cache = createCache(2000);

// cache.set("user", { id: 1, name: "John" });

// console.log(cache.get("user"));
// // { id: 1, name: "John" }

// // Après 2 secondes :
// console.log(cache.get("user"));
// // undefined

function createBankAccount(initialBalance) {
	let balance = initialBalance;

	return {
		deposit(amount) {
			if (amount > 0) {
				balance += amount;
			}
		},
		withdraw(amount) {
			if (amount > 0 && amount <= balance) {
				balance -= amount;
				return true;
			}
			return false;
		},
		getBalance() {
			return balance;
		}
	};
}

function createIdGenerator(prefix) {
	let counter = 0;

	return function () {
		counter += 1;
		return `${prefix}-${counter}`;
	};
}

function limitCalls(fn, maxCalls) {
	let calls = 0;

	return function (...args) {
		if (calls >= maxCalls) {
			return undefined;
		}
		calls += 1;
		return fn.apply(this, args);
	};
}

function createFilter(min) {
	return function (number) {
		return number >= min;
	};
}

function createCache(ttl) {
	const cache = new Map();

	function isValid(key) {
		const entry = cache.get(key);
		if (entry === undefined) {
			return false;
		}
		if (Date.now() >= entry.expiresAt) {
			cache.delete(key);
			return false;
		}
		return true;
	}

	return {
		set(key, value) {
			cache.set(key, { value, expiresAt: Date.now() + ttl });
		},
		get(key) {
			return isValid(key) ? cache.get(key).value : undefined;
		},
		has(key) {
			return isValid(key);
		},
		delete(key) {
			return cache.delete(key);
		}
	};
}

