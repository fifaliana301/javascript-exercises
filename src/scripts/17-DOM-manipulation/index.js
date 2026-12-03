// Sélectionner un élément avec querySelector et plusieurs éléments avec querySelectorAll.
const boutonSelection = document.querySelector("#bouton-selection");
const resultatSelection = document.querySelector("#resultat-selection");

boutonSelection.addEventListener("click", () => {
	const premiereCarte = document.querySelector(".carte-selection");
	const toutesLesCartes = document.querySelectorAll(".carte-selection");

	resultatSelection.textContent =
		`Première carte : "${premiereCarte.textContent}". ` +
		`${toutesLesCartes.length} cartes sélectionnées.`;
});

// Modifier le contenu textuel d'un élément avec textContent.
const boutonContenu = document.querySelector("#bouton-contenu");
const texteAModifier = document.querySelector("#texte-a-modifier");

boutonContenu.addEventListener("click", () => {
	texteAModifier.textContent = "Le contenu de cet élément a été modifié !";
});

// Changer directement les styles CSS d'un élément avec sa propriété style.
const boutonStyle = document.querySelector("#bouton-style");
const texteAStyliser = document.querySelector("#texte-a-styliser");

boutonStyle.addEventListener("click", () => {
	texteAStyliser.style.color = "#176b3a";
	texteAStyliser.style.fontWeight = "bold";
	texteAStyliser.style.fontSize = "1.25rem";
});

// Créer un élément avec createElement, puis l'ajouter avec append.
const boutonCreation = document.querySelector("#bouton-creation");
const listeCourses = document.querySelector("#liste-courses");
let nombreElements = 1;

boutonCreation.addEventListener("click", () => {
	nombreElements += 1;
	const nouvelElement = document.createElement("li");
	nouvelElement.textContent = `Nouvel élément ${nombreElements}`;
	listeCourses.append(nouvelElement);
});

// Ajouter ou retirer une classe CSS avec classList.toggle.
const boutonClasse = document.querySelector("#bouton-classe");
const texteAvecClasse = document.querySelector("#texte-avec-classe");

boutonClasse.addEventListener("click", () => {
	texteAvecClasse.classList.toggle("est-actif");
});
