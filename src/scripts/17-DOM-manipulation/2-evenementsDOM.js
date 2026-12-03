const formulaire = document.querySelector("#formulaire-inscription");
const nom = document.querySelector("#nom");
const email = document.querySelector("#email");
const motDePasse = document.querySelector("#mot-de-passe");
const statutFormulaire = document.querySelector("#statut-formulaire");

formulaire.addEventListener("submit", (event) => {
	event.preventDefault();

	if (!formulaire.checkValidity()) {
		statutFormulaire.textContent = "Vérifiez les champs signalés avant de continuer.";
		formulaire.reportValidity();
		return;
	}

	statutFormulaire.textContent = `Inscription validée pour ${nom.value} (${email.value}).`;
});

// Le bouton fournit l'objet événement, dont currentTarget désigne le bouton écouté.
const boutonMotDePasse = document.querySelector("#bouton-mot-de-passe");

boutonMotDePasse.addEventListener("click", (event) => {
	const bouton = event.currentTarget;
	const motDePasseVisible = motDePasse.type === "text";

	motDePasse.type = motDePasseVisible ? "password" : "text";
	bouton.textContent = motDePasseVisible
		? "Afficher le mot de passe"
		: "Masquer le mot de passe";
	bouton.setAttribute("aria-pressed", String(!motDePasseVisible));
});

// keydown expose notamment la touche pressée dans event.key.
const statutClavier = document.querySelector("#statut-clavier");

document.addEventListener("keydown", (event) => {
	statutClavier.textContent = `Touche détectée : ${event.key}`;

	if (event.key === "Escape" && document.activeElement === nom) {
		nom.value = "";
	}
});

// L'événement resize est émis par window lorsque la fenêtre change de taille.
const tailleFenetre = document.querySelector("#taille-fenetre");

function afficherTailleFenetre() {
	tailleFenetre.textContent = `Largeur : ${window.innerWidth}px — hauteur : ${window.innerHeight}px`;
}

window.addEventListener("resize", afficherTailleFenetre);
afficherTailleFenetre();

// Garder une référence à la fonction permet de la passer à removeEventListener.
const boutonCompteur = document.querySelector("#bouton-compteur");
const activerEcouteur = document.querySelector("#activer-ecouteur");
const desactiverEcouteur = document.querySelector("#desactiver-ecouteur");
const statutCompteur = document.querySelector("#statut-compteur");
let nombreClics = 0;

function compterClic() {
	nombreClics += 1;
	statutCompteur.textContent = `Nombre de clics : ${nombreClics}`;
}

activerEcouteur.addEventListener("click", () => {
	boutonCompteur.addEventListener("click", compterClic);
	boutonCompteur.disabled = false;
	activerEcouteur.disabled = true;
	desactiverEcouteur.disabled = false;
	statutCompteur.textContent = "Écouteur ajouté. Vous pouvez cliquer sur le compteur.";
});

desactiverEcouteur.addEventListener("click", () => {
	boutonCompteur.removeEventListener("click", compterClic);
	boutonCompteur.disabled = true;
	activerEcouteur.disabled = false;
	desactiverEcouteur.disabled = true;
	statutCompteur.textContent = "Écouteur supprimé.";
});
