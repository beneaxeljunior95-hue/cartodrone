// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== MENU =====

//--Menu burger--//
const burger = document.querySelector(".burger");
const navigation = document.querySelector(".navigations")

//--ouverture et fermerture du menu--//
if (burger && navigation){ 
burger.addEventListener("click", function () {
    burger.classList.toggle("ouvert");
    navigation.classList.toggle("ouvert");

    //--mise a jour de l'accessibilité---//
    const menuOuvert = burger.classList.contains("ouvert");
    burger.setAttribute("aria-expanded", menuOuvert);
    burger.setAttribute("aria-label", menuOuvert ? "Fermer le menu" : "Ouvrir le menu");
});

// selection des liens du menu
const liensMenu = document.querySelectorAll(".navigations a");
liensMenu.forEach(function (lien) {
    lien.addEventListener("click", function () {
        burger.classList.remove("ouvert");
        navigation.classList.remove("ouvert");
        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", "Ouvrir le menu");
    });
});
}

// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====


// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====

const formulaire = document.querySelector("#formulaire");
const confirmation = document.querySelector("#confirmation")

//verification de l'existance du formulaire
if (formulaire && confirmation) {
    formulaire.addEventListener("submit", function (event) {
        event.preventDefault();

        //verification des champs obligatoires
        if (!formulaire.checkValidity()) {
            formulaire.reportValidity();
            return;
        }
        //pour la recuperation des informations
        const nom = document.querySelector("#nom").value.trim();
        const email = document.querySelector("#email").value.trim();
        const profil = document.querySelector("#profil").value;
        const objet = document.querySelector("#objet").value;
        const message = document.querySelector("#message").value.trim();

        //verifier si les champs principaux ne sont pas vides
        if (nom === "" || email === "" || profil === "" || objet === "" || message === "") {
            confirmation.textContent = "Veuillez remplir tous les champs obligatoires.";
            return;
        }

        //pour afficher la confirmation de l'envoie

        confirmation.textContent = `Merci ${nom} ! Votre demande a bien été prise en compte.`;

        //pour réinitialiser le formulaire
        formulaire.reset();
    });

    //pour effacer le message de la confirmation lors de la réinitilisation
    formulaire.addEventListener("reset", function () {
        confirmation.textContent = "";
    });
}