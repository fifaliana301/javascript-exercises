const conteneurParent = document.querySelector("#conteneur-parent");
const boutonEnfant = document.querySelector("#bouton-enfant");
const arreterPropagation = document.querySelector("#arreter-propagation");
const statutEnfant = document.querySelector("#statut-enfant");
const statutParent = document.querySelector("#statut-parent");

boutonEnfant.addEventListener("click", (event) => {
	statutEnfant.textContent =
		`Gestionnaire enfant : target = ${event.target.nodeName}, ` +
		`currentTarget = ${event.currentTarget.id}.`;

	if (arreterPropagation.checked) {
		event.stopPropagation();
		statutEnfant.textContent += " Propagation arrêtée.";
	}
});

conteneurParent.addEventListener("click", (event) => {
	statutParent.textContent =
		`Le parent a reçu le clic : target = ${event.target.nodeName}, ` +
		`currentTarget = ${event.currentTarget.id}.`;
});

const formulaireTache = document.querySelector("#formulaire-tache");
const nouvelleTache = document.querySelector("#nouvelle-tache");
const listeTaches = document.querySelector("#liste-taches");
const statutDelegation = document.querySelector("#statut-delegation");

formulaireTache.addEventListener("submit", (event) => {
	event.preventDefault();

	const texte = nouvelleTache.value.trim();
	if (!texte) {
		statutDelegation.textContent = "Saisissez une tâche avant de l'ajouter.";
		nouvelleTache.focus();
		return;
	}

	const elementTache = document.createElement("li");
	elementTache.className = "task-item";

	const libelle = document.createElement("span");
	libelle.className = "task-label";
	libelle.textContent = texte;

	const boutonTerminer = document.createElement("button");
	boutonTerminer.type = "button";
	boutonTerminer.dataset.action = "toggle";
	boutonTerminer.setAttribute("aria-pressed", "false");
	const texteBoutonTerminer = document.createElement("span");
	texteBoutonTerminer.textContent = "Marquer comme faite";
	boutonTerminer.append(texteBoutonTerminer);

	const boutonSupprimer = document.createElement("button");
	boutonSupprimer.type = "button";
	boutonSupprimer.dataset.action = "delete";
	boutonSupprimer.textContent = "Supprimer";

	elementTache.append(libelle, boutonTerminer, boutonSupprimer);
	listeTaches.append(elementTache);
	nouvelleTache.value = "";
	nouvelleTache.focus();
	statutDelegation.textContent = `Tâche ajoutée : ${texte}.`;
});

listeTaches.addEventListener("click", (event) => {
	const cible = event.target;
	if (!(cible instanceof Element)) {
		return;
	}

	const bouton = cible.matches("button[data-action]")
		? cible
		: cible.closest("button[data-action]");

	if (!bouton || !listeTaches.contains(bouton)) {
		return;
	}

	const elementTache = bouton.closest(".task-item");
	const libelle = elementTache.querySelector(".task-label").textContent;

	if (bouton.dataset.action === "toggle") {
		const estTerminee = elementTache.classList.toggle("est-terminee");
		bouton.setAttribute("aria-pressed", String(estTerminee));
		bouton.querySelector("span").textContent = estTerminee
			? "Marquer comme à faire"
			: "Marquer comme faite";
		statutDelegation.textContent = estTerminee
			? `Tâche terminée : ${libelle}.`
			: `Tâche à faire : ${libelle}.`;
	} else if (bouton.dataset.action === "delete") {
		elementTache.remove();
		statutDelegation.textContent = `Tâche supprimée : ${libelle}.`;
	}
});
