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

const formulaireCulture = document.querySelector("#formulaire-culture");
const choixCulture = document.querySelector("#culture");
const resultat = document.querySelector("#resultat");

// ===== VERIFICATION DE LA PAGE =====

if (
  formulaireCulture &&
  choixCulture &&
  resultat &&
  typeof analyseSol !== "undefined" &&
  typeof besoinsCultures !== "undefined"
) {

  //  REMPLIR LA LISTE DES CULTURES

  besoinsCultures.forEach(function(culture) {

    const option = document.createElement("option");

    option.value = culture.id;
    option.textContent = culture.nom;

    choixCulture.appendChild(option);

  });

  //  VERIFIER LES DONNEES DU SOL


  function verifierDonneesSol() {

    const champs = [
      "ph",
      "azote",
      "phosphore",
      "potassium",
      "matiereOrganique",
      "texture",
      "surfaceHa"
    ];

    return champs.every(function(champ) {

      const valeur = analyseSol[champ];

      if (champ === "texture") {
        return typeof valeur === "string" &&
          valeur.trim() !== "";
      }

      return valeur !== null &&
        valeur !== undefined &&
        valeur !== "" &&
        Number.isFinite(Number(valeur)) &&
        Number(valeur) >= 0;

    });

  }
 
  //  FORMATAGE DES NOMBRES
  
  function formaterNombre(nombre) {

    return Number(nombre).toLocaleString("fr-FR", {
      maximumFractionDigits: 2
    });

  }

  // CALCULER LES ELEMENTS A AJOUTER

  function calculerApport(besoin, disponible) {

    return Math.max(0, besoin - disponible);

  }

  //  DIAGNOSTIC DE LA CULTURE
  
  function diagnostiquerCulture(culture) {

    const phCorrect =
      analyseSol.ph >= culture.phMin &&
      analyseSol.ph <= culture.phMax;

    const textureCorrecte =
      culture.textures.includes(analyseSol.texture);

    const matiereOrganiqueCorrecte =
      analyseSol.matiereOrganique >= culture.matiereOrganiqueMin;

    let diagnostic;
    let classeDiagnostic;
    let statut;

    if (!textureCorrecte) {

      diagnostic = "La texture actuelle du sol ne correspond pas aux textures favorables à cette culture. Une amélioration des conditions du sol est nécessaire.";
      classeDiagnostic = "diagnostic-negatif";
      statut = "Culture peu adaptée";

    } else if (phCorrect && matiereOrganiqueCorrecte) {

      diagnostic =
        "La culture peut réussir dans les conditions actuelles du sol. Une fertilisation adaptée reste nécessaire pour favoriser sa production.";

      classeDiagnostic = "diagnostic-positif";
      statut = "Culture adaptée";

    } else {

      diagnostic =
        "La culture peut réussir sous certaines conditions. Des améliorations du sol sont nécessaires avant ou pendant la culture.";

      classeDiagnostic = "diagnostic-attention";
      statut = "Culture adaptée sous conditions";

    }

    return {
      diagnostic: diagnostic,
      classeDiagnostic: classeDiagnostic,
      statut: statut,
      phCorrect: phCorrect,
      textureCorrecte: textureCorrecte,
      matiereOrganiqueCorrecte: matiereOrganiqueCorrecte
    };

  }
  // AFFICHER LES RESULTATS

  function afficherResultat(culture) {

    // Vérifier les données du sol

    if (!verifierDonneesSol()) {

      resultat.innerHTML = `

        <div class="diagnostic diagnostic-attention">

          <h3>Données du sol incomplètes</h3>

          <p>
            Certaines caractéristiques du sol ne sont pas
            renseignées dans le fichier donnees.js.
            Veuillez vérifier les données.
          </p>

        </div>

      `;

      return;

    }
    // ===== CALCUL DES APPORTS PAR HECTARE =====
    const apportAzote = calculerApport(
      culture.azote,
      analyseSol.azote
    );
    const apportPhosphore = calculerApport(
      culture.phosphore,
      analyseSol.phosphore
    );
    const apportPotassium = calculerApport(
      culture.potassium,
      analyseSol.potassium
    );
    // ===== CALCUL DES APPORTS POUR LA PARCELLE =====
    const surface = analyseSol.surfaceHa;
    const azoteParcelle = apportAzote * surface;
    const phosphoreParcelle = apportPhosphore * surface;
    const potassiumParcelle = apportPotassium * surface;

    // ===== DIAGNOSTIC =====
    const bilan = diagnostiquerCulture(culture);
    // ===== MATIERE ORGANIQUE =====
    const matiereOrganique =
      bilan.matiereOrganiqueCorrecte
        ? "Suffisante"
        : "À améliorer";


    // ===== ETAT DU PH =====

    const etatPh =
      bilan.phCorrect ? "Adapté" : "À corriger";


    // ===== ETAT DE LA TEXTURE =====

    const etatTexture =
      bilan.textureCorrecte ? "Adaptée" : "Non adaptée";

    // ===== ETAT DE VERIFICATION DES BESOINS =====

    const avertissement = culture.aVerifier
      ? `
        <p class="precision-resultat">
          Attention : les besoins nutritifs de cette culture
          sont encore indicatifs et doivent être vérifiés.
          Source : ${culture.source}
        </p>
      `
      : "";

    //CONSTRUCTION DE LA PAGE RESULTAT

    resultat.innerHTML = `

      <h2 class="titre-resultat">
        Résultat de votre choix : ${culture.nom}
      </h2>

      <p class="texte-resultat">
        Voici les quantités d'éléments nutritifs à apporter
        pour améliorer les conditions du sol et favoriser
        la production de ${culture.nom}.</p>

      <!-- INFORMATIONS DE LA PARCELLE -->

      <div class="information-parcelle">

        <p>
          <strong>Parcelle :</strong>
          ${analyseSol.parcelle || "Non renseignée"}
        </p>

        <p>
          <strong>Surface :</strong>
          ${formaterNombre(surface)} hectare(s)
        </p>

        <p>
          <strong>Rendement visé :</strong>
          ${formaterNombre(culture.rendementVise)} t/ha
        </p>

      </div>

      <!-- TABLEAU DES BESOINS NUTRITIFS -->

      <h3 class="texte-resultat">
        Éléments nutritifs à ajouter
      </h3>

      <div class="tableau-resultat">

        <!-- AZOTE -->

        <div class="ligne-resultat">

          <span>Azote (N)</span>

          <span>
            ${formaterNombre(apportAzote)} kg/ha
          </span>

          <span>
            ${formaterNombre(azoteParcelle)} kg/parcelle
          </span>

        </div>

        <!-- PHOSPHORE -->

        <div class="ligne-resultat">

          <span>Phosphore (P₂O₅)</span>

          <span>
            ${formaterNombre(apportPhosphore)} kg/ha
          </span>

          <span>
            ${formaterNombre(phosphoreParcelle)} kg/parcelle
          </span>

        </div>

        <!-- POTASSIUM -->

        <div class="ligne-resultat">

          <span>Potassium (K₂O)</span>

          <span>
            ${formaterNombre(apportPotassium)} kg/ha
          </span>

          <span>
            ${formaterNombre(potassiumParcelle)} kg/parcelle
          </span>

        </div>

        <!-- MATIERE ORGANIQUE -->

        <div class="ligne-resultat">

          <span>Matière organique</span>

          <span>
            ${formaterNombre(analyseSol.matiereOrganique)} %
          </span>

          <span>${matiereOrganique}</span>

        </div>

        <!-- TEXTURE -->

        <div class="ligne-resultat">

          <span>Texture</span>

          <span>${analyseSol.texture}</span>

          <span>${etatTexture}</span>

        </div>

        <!-- PH -->

        <div class="ligne-resultat">

          <span>pH du sol</span>

          <span>${formaterNombre(analyseSol.ph)}</span>

          <span>${etatPh}</span>

        </div>

      </div>

      <!-- DIAGNOSTIC FINAL -->

      <div class="diagnostic ${bilan.classeDiagnostic}">

        <h3>Diagnostic de la culture</h3>

        <span class="statut-diagnostic ${
          bilan.classeDiagnostic === "diagnostic-positif"
            ? "statut-positif"
            : bilan.classeDiagnostic === "diagnostic-attention"
              ? "statut-attention"
              : "statut-negatif"
        }">

          ${bilan.statut}

        </span>

        <p>
          ${bilan.diagnostic}
        </p>

      </div>

      <!-- AVERTISSEMENT SUR LES DONNEES -->

      ${avertissement}

      <p class="precision-resultat">

        Les quantités indiquées sont des apports complémentaires
        théoriques calculés à partir des données renseignées
        dans CartoDrone. Elles sont exprimées en éléments
        nutritifs et non en quantité de produit fertilisant.

      </p>

    `;

  }

  //  EVENEMENT DU FORMULAIRE

  formulaireCulture.addEventListener("submit", function(event) {

    event.preventDefault();

    const cultureChoisie = choixCulture.value;

    // Vérifier le choix

    if (cultureChoisie === "") {

      resultat.innerHTML = `

        <p class="message-attente">
          Veuillez choisir une culture pour afficher
          les recommandations.
        </p>

      `;

      return;

    }

    // Rechercher la culture

    const culture = besoinsCultures.find(function(element) {

      return element.id === cultureChoisie;

    });

    // Vérifier l'existence de la culture

    if (!culture) {

      resultat.innerHTML = `
        <p>Culture introuvable dans les données.</p>
      `;

      return;

    }

    // Afficher les résultats

    afficherResultat(culture);

  });

}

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

    });
}