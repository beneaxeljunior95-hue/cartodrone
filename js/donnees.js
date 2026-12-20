// =========================================================
// CartoDrone — donnees.js
// Les données de l'outil de recommandation, séparées de la logique (script.js).
// Chargé uniquement par pages/recommandation.html, AVANT script.js.
//
// Unités : toutes les quantités d'éléments sont en kilogrammes par hectare (kg/ha) :
//   azote exprimé en N, phosphore en P2O5, potassium en K2O.
// Les deux objets utilisent les MÊMES noms de champs et les MÊMES unités :
// votre script peut ainsi comparer, champ par champ, ce que le sol contient
// et ce dont la culture a besoin.
// =========================================================

// ===== VOTRE SOL : résultats de VOS analyses =====
// TODO : remplacez chaque null par vos résultats (fosse, laboratoire, drone).
// Le laboratoire donne souvent des mg/kg ou des % : la conversion en kg/ha
// fait partie du travail (MATH6). Piste : masse de terre d'un hectare (en t)
// = 10 000 m² × profondeur (m) × densité apparente (t/m³).
// Détaillez votre calcul dans docs/rapport-fosse.md.
const analyseSol = {
  parcelle: "parcelle-DFS",          // texte : nom ou lieu de la parcelle
  surfaceHa: 1,         // nombre : surface mesurée par drone / GPS, en hectares (ha)
  profondeurCm: 120,      // nombre : épaisseur de sol analysée, en centimètres (cm)
  densiteApparente: 1.40,  // nombre : densité apparente du sol, en t/m³
  ph: 6.2,                // nombre : pH eau
  azote: 45,             // nombre : azote disponible, en kg N/ha
  phosphore: 35,         // nombre : phosphore assimilable, en kg P2O5/ha
  potassium: 90,         // nombre : potassium échangeable, en kg K2O/ha
  matiereOrganique: 2.0,  // nombre : matière organique, en % (environ carbone organique × 1,72)
  texture: "sablo-limoneuse"            // texte : une des textures de la liste ci-dessous
};

// Textures possibles : écrivez-les TOUJOURS avec ces mots exacts, dans
// analyseSol comme dans besoinsCultures, sinon la comparaison échouera.
// "sableuse", "sablo-limoneuse", "limoneuse", "limono-argileuse", "argileuse"

// ===== BESOINS DES CULTURES : un objet par culture =====
// ⚠ Les valeurs du maïs sont INDICATIVES (un ordre de grandeur, pas une référence).
// Vérifiez-les avec votre formateur d'agronomie, indiquez votre source,
// puis passez aVerifier à false. La validité des informations est évaluée.
const besoinsCultures = [
  {
    id: "mais",                      // texte : identifiant unique, minuscules, sans accent ni espace
    nom: "Maïs",                     // texte : nom affiché
    nomScientifique: "Zea mays",     // texte
    rendementVise: 4,                // nombre : rendement visé, en tonnes de grain par hectare (t/ha)
    phMin: 5.5,                      // nombre : pH minimal toléré
    phMax: 7.5,                      // nombre : pH maximal toléré
    azote: 120,                      // nombre : besoin en azote, en kg N/ha
    phosphore: 60,                   // nombre : besoin en phosphore, en kg P2O5/ha
    potassium: 60,                   // nombre : besoin en potassium, en kg K2O/ha
    matiereOrganiqueMin: 2,          // nombre : matière organique minimale, en %
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"], // textures favorables
    aVerifier: true,                 // booléen : passez à false une fois les valeurs vérifiées
    source: "IITA - Manual for Farmers and Extension workers. Recommandation indicative pour le sol pauvre." // texte : d'où viennent ces valeurs
  },

  // TODO : ajoutez vos cultures ici, avec exactement les mêmes champs et les mêmes unités.
  // N'oubliez pas la virgule entre deux objets du tableau.

  {
    id: "tomate",                      // texte : identifiant unique, minuscules, sans accent ni espace
    nom: "Tomate",                     // texte : nom affiché
    nomScientifique: "Solanum lycopersicum",     // texte
    rendementVise: 30,                // nombre : rendement visé, en tonnes de grain par hectare (t/ha)
    phMin: 5.5,                      // nombre : pH minimal toléré
    phMax: 6.8,                      // nombre : pH maximal toléré
    azote: 120,                      // nombre : besoin en azote, en kg N/ha
    phosphore: 135,                   // nombre : besoin en phosphore, en kg P2O5/ha
    potassium: 219,                   // nombre : besoin en potassium, en kg K2O/ha
    matiereOrganiqueMin: 2,          // nombre : matière organique minimale, en %
    textures: ["sableuse", "sablo-limoneuse", "limoneuse", "limono-argileuse"], // textures favorables
    aVerifier: true,                 // booléen : passez à false une fois les valeurs vérifiées
    source: "Syngenta kenya - Vegetables Catalogue. Recommandation calculée pour 30 t/ha." // texte : d'où viennent ces valeurs
  },

  {
    id: "gombo",                      // texte : identifiant unique, minuscules, sans accent ni espace
    nom: "Gombo",                     // texte : nom affiché
    nomScientifique: "Abelmoschus esculent",     // texte
    rendementVise: 10,                // nombre : rendement visé, en tonnes de grain par hectare (t/ha)
    phMin: 6,                      // nombre : pH minimal toléré
    phMax: 6.8,                      // nombre : pH maximal toléré
    azote: 53,                      // nombre : besoin en azote, en kg N/ha
    phosphore: 30,                   // nombre : besoin en phosphore, en kg P2O5/ha
    potassium: 30,                   // nombre : besoin en potassium, en kg K2O/ha
    matiereOrganiqueMin: 2,          // nombre : matière organique minimale, en %
    textures: ["sableuse", "sablo-limoneuse", "limoneuse"], // textures favorables
    aVerifier: true,                 // booléen : passez à false une fois les valeurs vérifiées
    source: "World Vegetable Center - Good Agricultural Practices for Okra. Programme NPK et urée indicatif." // texte : d'où viennent ces valeurs
  },

  {
    id: "aubergine",                      // texte : identifiant unique, minuscules, sans accent ni espace
    nom: "Aubergine",                     // texte : nom affiché
    nomScientifique: "Solanum melongena",     // texte
    rendementVise: 25,                // nombre : rendement visé, en tonnes de grain par hectare (t/ha)
    phMin: 5.5,                      // nombre : pH minimal toléré
    phMax: 7,                      // nombre : pH maximal toléré
    azote: 195,                      // nombre : besoin en azote, en kg N/ha
    phosphore: 255,                   // nombre : besoin en phosphore, en kg P2O5/ha
    potassium: 135,                   // nombre : besoin en potassium, en kg K2O/ha
    matiereOrganiqueMin: 2,          // nombre : matière organique minimale, en %
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"], // textures favorables
    aVerifier: true,                 // booléen : passez à false une fois les valeurs vérifiées
    source: "South Africain Department of Agriculture - Egglant production Guide. P et K concertis en oxydes." // texte : d'où viennent ces valeurs
  },

  {
    id: "laitue",                      // texte : identifiant unique, minuscules, sans accent ni espace
    nom: "Laitue",                     // texte : nom affiché
    nomScientifique: "Lactuca sativa",     // texte
    rendementVise: 25,                // nombre : rendement visé, en tonnes de grain par hectare (t/ha)
    phMin: 6.0,                      // nombre : pH minimal toléré
    phMax: 7.0,                      // nombre : pH maximal toléré
    azote: 120,                      // nombre : besoin en azote, en kg N/ha
    phosphore: 80,                   // nombre : besoin en phosphore, en kg P2O5/ha
    potassium: 150,                   // nombre : besoin en potassium, en kg K2O/ha
    matiereOrganiqueMin: 2,          // nombre : matière organique minimale, en %
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"], // textures favorables
    aVerifier: true,                 // booléen : passez à false une fois les valeurs vérifiées
    source: "IFA -word Fertiliser Use Manual. Repère d'absorption en conditions tropicales." // texte : d'où viennent ces valeurs
  },

];
