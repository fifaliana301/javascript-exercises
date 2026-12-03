/*
Énoncés d'exercices : les fonctions de rappel (callbacks) — niveau senior

1. Construire un pipeline de transformations
Créez `pipe(value, ...callbacks)` pour transmettre une valeur à une suite de
callbacks synchrones, dans l'ordre. Définissez le résultat lorsque la liste est
vide et le comportement si un callback lève une erreur. Vérifiez que chaque
étape reçoit le résultat de la précédente.

2. Implémenter un map asynchrone à concurrence limitée
Créez `mapAsync(items, callback, concurrency)`. Le callback adopte la forme
`(item, index, done)`, où `done(error, value)` termine une tâche. Limitez le
nombre de tâches simultanées, conservez l'ordre des résultats et garantissez
un seul appel au callback final. Précisez la stratégie d'arrêt ou de poursuite
en cas d'erreur, ainsi que le traitement des entrées invalides.

3. Créer un callback à exécution unique
Implémentez `once(callback)` : seul le premier appel exécute la fonction
originale et les appels suivants réutilisent son résultat. Préservez `this` et
les arguments. Décidez et testez si une exception est mémorisée ou permet une
nouvelle tentative.

4. Gérer les callbacks avec debounce et throttle
Implémentez `debounce(callback, delay)` et `throttle(callback, interval)` en
préservant `this` et les arguments. Fournissez une méthode `cancel` et, pour
debounce, une méthode `flush`. Testez les temporisateurs avec une horloge
contrôlable et vérifiez précisément les appels en début et fin d'intervalle.

5. Orchestrer des tâches parallèles
Implémentez `parallel(tasks, callback)` pour des tâches de forme
`(done) => ...`, avec `done(error, result)`. Placez les résultats selon l'ordre
des tâches, empêchez qu'une tâche ou le callback final soit compté plusieurs
fois, et choisissez une stratégie explicite pour les erreurs et la liste vide.

Consignes générales : fournissez des tests pour les cas limites et les erreurs,
ne modifiez pas les entrées, et indiquez les garanties de chaque API concernant
l'ordre, la concurrence et le nombre d'appels des callbacks.
*/

// Implémentations
function pipe(value, ...callbacks) {
	return callbacks.reduce((result, callback) => {
		if (typeof callback !== "function") throw new TypeError("Chaque étape doit être une fonction");
		return callback(result);
	}, value);
}

function mapAsync(items, callback, concurrency, doneFinal) {
	if (typeof doneFinal !== "function") throw new TypeError("doneFinal doit être une fonction");
	if (!Array.isArray(items)) return doneFinal(new TypeError("items doit être un tableau"));
	if (typeof callback !== "function") return doneFinal(new TypeError("callback doit être une fonction"));
	if (!Number.isInteger(concurrency) || concurrency < 1) {
		return doneFinal(new RangeError("concurrency doit être un entier positif"));
	}
	if (items.length === 0) return doneFinal(null, []);

	const results = new Array(items.length);
	let next = 0;
	let active = 0;
	let completed = 0;
	let firstError;
	let hasError = false;
	let finalCalled = false;
	let pumping = false;

	function finishIfReady() {
		if (finalCalled || active !== 0) return;
		if (hasError || completed === items.length) {
			finalCalled = true;
			doneFinal(hasError ? firstError : null, hasError ? undefined : results);
		}
	}

	function pump() {
		if (pumping || finalCalled) return;
		pumping = true;
		while (!hasError && active < concurrency && next < items.length) {
			const index = next++;
			active++;
			let taskFinished = false;
			const done = (error, value) => {
				if (taskFinished || finalCalled) return;
				taskFinished = true;
				active--;
				if (error != null) {
					if (!hasError) {
						hasError = true;
						firstError = error;
					}
				} else {
					results[index] = value;
					completed++;
				}
				if (!hasError) pump();
				finishIfReady();
			};
			try {
				callback(items[index], index, done);
			} catch (error) {
				done(error);
			}
		}
		pumping = false;
		finishIfReady();
	}

	pump();
}

function once(callback) {
	if (typeof callback !== "function") throw new TypeError("callback doit être une fonction");
	let called = false;
	let result;
	return function (...args) {
		if (called) return result;
		const value = callback.apply(this, args); // Une exception laisse la fonction réessayable.
		result = value;
		called = true;
		return result;
	};
}

function debounce(callback, delay) {
	if (typeof callback !== "function") throw new TypeError("callback doit être une fonction");
	if (!Number.isFinite(delay) || delay < 0) throw new RangeError("delay doit être positif ou nul");
	let timer = null;
	let context;
	let args;
	let pending = false;

	function invoke() {
		const thisArg = context;
		const callArgs = args;
		pending = false;
		context = args = undefined;
		return callback.apply(thisArg, callArgs);
	}

	function debounced(...nextArgs) {
		if (timer !== null) clearTimeout(timer);
		context = this;
		args = nextArgs;
		pending = true;
		timer = setTimeout(() => {
			timer = null;
			invoke();
		}, delay);
	}

	debounced.cancel = () => {
		if (timer !== null) clearTimeout(timer);
		timer = null;
		context = args = undefined;
		pending = false;
	};
	debounced.flush = () => {
		if (!pending) return undefined;
		if (timer !== null) clearTimeout(timer);
		timer = null;
		return invoke();
	};
	return debounced;
}

function throttle(callback, interval) {
	if (typeof callback !== "function") throw new TypeError("callback doit être une fonction");
	if (!Number.isFinite(interval) || interval < 0) throw new RangeError("interval doit être positif ou nul");
	let lastCall = null;
	const throttled = function (...args) {
		const now = Date.now();
		if (lastCall === null || now - lastCall >= interval) {
			lastCall = now;
			return callback.apply(this, args);
		}
	};
	throttled.cancel = () => { lastCall = null; };
	return throttled;
}

function parallel(tasks, callback) {
	if (typeof callback !== "function") throw new TypeError("callback doit être une fonction");
	if (!Array.isArray(tasks)) return callback(new TypeError("tasks doit être un tableau"));
	if (tasks.length === 0) return callback(null, []);

	const results = new Array(tasks.length);
	let completed = 0;
	let finalCalled = false;
	const finish = (error, value) => {
		if (finalCalled) return;
		finalCalled = true;
		callback(error, value);
	};

	tasks.forEach((task, index) => {
		let taskFinished = false;
		const done = (error, value) => {
			if (taskFinished || finalCalled) return;
			taskFinished = true;
			if (error != null) return finish(error);
			results[index] = value;
			completed++;
			if (completed === tasks.length) finish(null, results);
		};
		try {
			if (typeof task !== "function") throw new TypeError(`La tâche ${index} doit être une fonction`);
			task(done);
		} catch (error) {
			done(error);
		}
	});
}

// Exemples : lancer runCallbackExamples() pour les afficher dans la console.
async function runCallbackExamples() {
	console.log("pipe:", pipe(2, value => value + 1, value => value * 3));

	// mapAsync appelle pump() pour lancer au plus deux tâches à la fois.
	const mapped = await new Promise((resolve, reject) => {
		mapAsync([1, 2, 3], (value, index, done) => {
			console.log("mapAsync lancé:", value);
			setTimeout(() => done(null, value * 10), 5);
		}, 2, (error, results) => error ? reject(error) : resolve(results));
	});
	console.log("mapAsync résultats:", mapped);

	const greetOnce = once(name => `Bonjour ${name}`);
	console.log("once:", greetOnce("Ada"), greetOnce("Grace"));

	await new Promise(resolve => {
		const search = debounce(value => {
			console.log("debounce:", value);
			resolve();
		}, 10);
		search("premier");
		search("dernier"); // Seul le dernier appel sera exécuté.
	});

	const limited = throttle(value => console.log("throttle:", value), 10);
	limited("immédiat");
	limited("ignoré");
	await new Promise(resolve => setTimeout(resolve, 11));
	limited("après intervalle");

	const parallelResults = await new Promise((resolve, reject) => {
		parallel([
			done => setTimeout(() => done(null, "a"), 8),
			done => setTimeout(() => done(null, "b"), 1)
		], (error, results) => error ? reject(error) : resolve(results));
	});
	console.log("parallel résultats:", parallelResults);
}

// Tests exécutables avec runCallbackTests() dans un environnement Node.js.
async function runCallbackTests() {
	const assert = require("node:assert/strict");
	assert.equal(pipe(2, x => x + 1, x => x * 3), 9);
	assert.equal(pipe(4), 4);
	assert.throws(() => pipe(1, () => { throw new Error("stop"); }, () => 2), /stop/);

	const mapped = await new Promise((resolve, reject) => {
		mapAsync([1, 2, 3], (item, index, done) => {
			setTimeout(() => done(null, item * 2), (3 - index) * 2);
		}, 2, (error, values) => error ? reject(error) : resolve(values));
	});
	assert.deepEqual(mapped, [2, 4, 6]);
	let finalCount = 0;
	mapAsync([], (item, index, done) => done(null, item), 1, (error, values) => {
		assert.equal(error, null); assert.deepEqual(values, []); finalCount++;
	});
	assert.equal(finalCount, 1);

	let attempts = 0;
	const onlyOnce = once(function (value) {
		if (++attempts === 1) throw new Error("retry");
		return this.base + value;
	});
	assert.throws(() => onlyOnce.call({ base: 10 }, 2), /retry/);
	assert.equal(onlyOnce.call({ base: 10 }, 2), 12);
	assert.equal(onlyOnce.call({ base: 20 }, 5), 12);

	const originalSetTimeout = globalThis.setTimeout;
	const originalClearTimeout = globalThis.clearTimeout;
	const originalNow = Date.now;
	let now = 0;
	let timerId = 0;
	const timers = new Map();
	globalThis.setTimeout = (fn, delay) => {		const id = ++timerId;
		timers.set(id, { fn, at: now + delay });
		return id;
	};
	globalThis.clearTimeout = id => timers.delete(id);
	Date.now = () => now;
	function advance(ms) {
		now += ms;
		for (const [id, timer] of [...timers]) {
			if (timer.at <= now && timers.has(id)) { timers.delete(id); timer.fn(); }
		}
	}
	try {
		const calls = [];
		const target = { name: "ctx" };
		const debounced = debounce(function (value) { calls.push([this.name, value]); }, 10);
		debounced.call(target, 1); advance(5); debounced.call(target, 2); advance(9);
		assert.deepEqual(calls, []); advance(1);
		assert.deepEqual(calls, [["ctx", 2]]);
		debounced.call(target, 3); assert.equal(debounced.flush(), undefined);
		assert.deepEqual(calls.at(-1), ["ctx", 3]);
		debounced.call(target, 4); debounced.cancel(); advance(10);
		assert.equal(calls.length, 2);

		const throttled = throttle(function (value) { calls.push([this.name, value]); }, 10);
		throttled.call(target, 5); advance(9); throttled.call(target, 6);
		advance(1); throttled.call(target, 7);
		assert.deepEqual(calls.slice(-2), [["ctx", 5], ["ctx", 7]]);
		throttled.cancel(); throttled.call(target, 8);
		assert.deepEqual(calls.at(-1), ["ctx", 8]);
	} finally {
		globalThis.setTimeout = originalSetTimeout;
		globalThis.clearTimeout = originalClearTimeout;
		Date.now = originalNow;
	}

	const parallelResults = await new Promise((resolve, reject) => {
		parallel([
			done => setTimeout(() => done(null, "a"), 8),
			done => setTimeout(() => done(null, "b"), 1)
		], (error, values) => error ? reject(error) : resolve(values));
	});
	assert.deepEqual(parallelResults, ["a", "b"]);
	console.log("Tous les tests des callbacks sont réussis.");
}



/*
Logiques et algorithmes en pseudo-code
======================================

1. pipe(value, ...callbacks)
---------------------------
Décisions : une liste vide renvoie value. Une erreur est propagée et arrête
immédiatement le pipeline.

fonction pipe(value, callbacks...):
	resultat <- value
	pour chaque callback dans callbacks, dans l'ordre:
		resultat <- callback(resultat)
	renvoyer resultat

Garanties : exécution séquentielle ; chaque étape reçoit le résultat précédent.
Tests : liste vide, une ou plusieurs étapes, erreur au milieu et vérification
que les étapes suivantes ne sont pas exécutées.

2. mapAsync(items, callback, concurrency, doneFinal)
----------------------------------------------------
Décisions : valider que items est un tableau, callback une fonction et
concurrency un entier positif. Au premier échec, ne plus lancer de tâches,
attendre les tâches déjà lancées, puis appeler doneFinal(error) une seule fois.
Une liste vide produit [] immédiatement. Les résultats suivent l'ordre d'entrée.

fonction mapAsync(items, callback, concurrency, doneFinal):
	si entrées invalides: doneFinal(erreur) une fois ; terminer
	si items est vide: doneFinal(null, []) ; terminer
	résultats <- tableau de items.length cases
	prochain <- 0 ; actifs <- 0 ; réussis <- 0
	erreur <- aucune ; finalAppelé <- faux

	fonction lancer():
		tant que erreur est absente ET actifs < concurrency
			  ET prochain < items.length:
			i <- prochain ; prochain <- prochain + 1 ; actifs <- actifs + 1
			tâcheTerminée <- faux
			fonction terminerTâche(err, valeur):
				si tâcheTerminée: ignorer ; terminer
				tâcheTerminée <- vrai ; actifs <- actifs - 1
				si err:
					erreur <- err
					si actifs = 0 ET non finalAppelé:
						finalAppelé <- vrai ; doneFinal(err)
				sinon:
					résultats[i] <- valeur ; réussis <- réussis + 1
					si réussis = items.length ET non finalAppelé:
						finalAppelé <- vrai ; doneFinal(null, résultats)
					sinon lancer()
			essayer callback(items[i], i, terminerTâche)
			si callback lève une exception: terminerTâche(exception, indéfini)

	lancer()

Garanties : au plus concurrency tâches simultanées ; résultats ordonnés ; un
seul comptage par tâche et un seul appel final. Tests : tableau vide, concurrence
1 et supérieure à 1, fin dans le désordre, callback double, erreur et entrées
invalides.

3. once(callback)
-----------------
Décisions : mémoriser le résultat d'une exécution réussie. En cas d'exception,
ne pas mémoriser l'appel afin qu'une tentative suivante soit possible.

fonction once(callback):
	terminé <- faux ; résultat <- indéfini
	renvoyer fonction(...arguments):
		si terminé: renvoyer résultat
		valeur <- callback.apply(this, arguments)
		résultat <- valeur ; terminé <- vrai
		renvoyer valeur

Garanties : l'original est exécuté au plus une fois après réussite ; this et les
arguments du premier appel sont préservés ; les appels suivants réutilisent le
même résultat. Tests : this, arguments, résultat indéfini, appels répétés et
exception suivie d'une nouvelle tentative.

4. debounce(callback, delay) et throttle(callback, interval)
-------------------------------------------------------------
Utiliser une horloge contrôlable dans les tests pour avancer le temps sans
attendre réellement.

Debounce : chaque appel annule le temporisateur précédent et mémorise le this et
les arguments les plus récents. À l'expiration du délai sans nouvel appel,
exécuter callback. cancel annule et efface l'appel en attente. flush annule le
temporisateur et exécute immédiatement l'appel en attente, s'il existe.

fonction debounce(callback, delay):
	timer <- aucun ; contexte <- aucun ; args <- aucun
	wrapper(...nouveauxArgs):
		annuler timer s'il existe
		contexte <- this ; args <- nouveauxArgs
		timer <- programmer après delay:
			effacer timer ; callback.apply(contexte, args)
			effacer contexte et args
	wrapper.cancel(): annuler timer ; effacer timer, contexte et args
	wrapper.flush(): si timer existe, annuler timer et exécuter l'appel mémorisé

Throttle : exécuter immédiatement le premier appel, puis ignorer les appels
jusqu'à ce que interval soit écoulé. À la limite exacte, un nouvel appel est
autorisé. cancel réinitialise la période.

fonction throttle(callback, interval):
	dernier <- aucun
	wrapper(...args):
		maintenant <- horloge()
		si dernier est aucun OU maintenant - dernier >= interval:
			dernier <- maintenant
			callback.apply(this, args)
	wrapper.cancel(): dernier <- aucun

Garanties : debounce ne garde que le dernier appel d'une rafale ; throttle
exécute au plus une fois par intervalle ; this et arguments sont préservés pour
chaque appel exécuté. Tests : appels rapprochés, délai exact, début/fin
d'intervalle, cancel, flush, this et arguments.

5. parallel(tasks, callback)
----------------------------
Décisions : démarrer toutes les tâches. À la première erreur, appeler le
callback final une seule fois avec cette erreur ; les résultats ultérieurs sont
ignorés. Une liste vide appelle callback(null, []) immédiatement. Une exception
synchrone d'une tâche est traitée comme une erreur.

fonction parallel(tasks, callback):
	valider tasks et callback ; si invalides: callback(erreur) une fois
	si tasks est vide: callback(null, []) ; terminer
	résultats <- tableau de tasks.length cases
	terminées <- 0 ; finalAppelé <- faux
	pour chaque tâche d'index i:
		tâcheTerminée <- faux
		fonction done(err, valeur):
			si tâcheTerminée OU finalAppelé: ignorer ; terminer
			tâcheTerminée <- vrai
			si err: finalAppelé <- vrai ; callback(err) ; terminer
			résultats[i] <- valeur ; terminées <- terminées + 1
			si terminées = tasks.length:
				finalAppelé <- vrai ; callback(null, résultats)
		essayer tâche(done)
		si tâche lève une exception: done(exception, indéfini)

Garanties : démarrage parallèle sans limite ; résultats dans l'ordre des tâches ;
chaque tâche et le callback final ne sont comptés qu'une fois. Tests : liste vide,
fin dans le désordre, done appelé deux fois, erreur, entrées invalides et
exception synchrone.
*/




