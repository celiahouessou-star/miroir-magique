// ---------------------------------------------------------------------------
// Tous les textes du site sont ici : modifiez-les sans toucher aux composants.
// Les valeurs entre crochets [ ] sont à compléter.
// ---------------------------------------------------------------------------

export const site = {
  nom: "Miroir magique",
  signature: ["Rien à toucher.", "Rien qu'à vous.", "Rien n'est enregistré."],
  formation: "Master Produits et Services Multimédia",
  universite: "Université Marie et Louis Pasteur, Montbéliard",
  // Laissez vide tant que l'adresse n'est pas créée : le site affichera « à compléter ».
  contactEmail: "",
  contactPresse: "[Prénom Nom]",
  telephonePresse: "[numéro à compléter]",
  reseaux: [
    { nom: "Instagram", url: "" },
    { nom: "LinkedIn", url: "" },
    { nom: "Facebook", url: "" },
  ],
  // Adresse d'un service de formulaire (Formspree, Basin, Netlify Forms…).
  // Vide : le formulaire ouvre la messagerie de la personne avec un courriel prérempli.
  formEndpoint: "",
};

export const navigation = [
  { id: "principe", label: "Le principe" },
  { id: "vie-privee", label: "Vie privée" },
  { id: "projet", label: "Le projet" },
  { id: "equipe", label: "L'équipe" },
  { id: "participer", label: "Participer" },
  { id: "presse", label: "Presse" },
];

export const hero = {
  surtitre: "Le miroir connecté qui vous reconnaît",
  titre: ["Miroir, mon beau miroir,", "dis-moi ce qui m'attend aujourd'hui."],
  texte:
    "Le Miroir magique reconnaît chaque membre du foyer et lui affiche ses informations du jour : météo, rendez-vous, rappels. Personne n'a rien à toucher, chacun ne voit que ce qui le concerne, et aucune photo n'est enregistrée.",
};

export const etapes = [
  {
    icone: "user",
    titre: "Je me place devant",
    texte: "Un capteur détecte ma présence. L'écran sort de la veille et affiche l'heure et la météo.",
  },
  {
    icone: "scan",
    titre: "Il me reconnaît",
    texte: "Une petite caméra repère mon visage et le compare aux profils du foyer, en moins de deux secondes.",
  },
  {
    icone: "cards",
    titre: "Je vois ma journée",
    texte: "Mon prénom, mon prochain rendez-vous, mes rappels : trois cartes au maximum, rien qu'à moi.",
  },
];

// Les scénarios alimentent aussi la démonstration interactive.
export const situations = [
  {
    id: "justine",
    nom: "Justine, 34 ans",
    contexte: "Active, vit en famille, journées chargées, partage la salle de bain.",
    attente: "Voir sa journée d'un coup d'œil en se préparant.",
  },
  {
    id: "jeanne",
    nom: "Jeanne, 78 ans",
    contexte: "Vit seule, peu à l'aise avec le smartphone, oublie parfois ses rendez-vous médicaux.",
    attente: "Être rappelée de l'essentiel, en gros caractères, sans rien manipuler.",
  },
  {
    id: "partage",
    nom: "Quelqu'un arrive",
    contexte: "Le fils de Justine entre pendant qu'elle se prépare.",
    attente: "Les cartes se masquent ; Justine choisit de garder ou de masquer.",
  },
  {
    id: "invite",
    nom: "Un invité",
    contexte: "Une personne de passage, qui n'a pas de profil.",
    attente: "Utiliser un miroir ordinaire, sans être filmée ni enregistrée.",
  },
];

export const profils = {
  justine: {
    prenom: "Justine",
    grand: false,
    cartes: [
      { couleur: "accent", icone: "calendar", texte: "09:00 · Réunion projet" },
      { couleur: "warn", icone: "bell", texte: "Dossier à signer" },
      { couleur: "muted", icone: "plus", texte: "+ 2 autres évènements" },
    ],
  },
  jeanne: {
    prenom: "Jeanne",
    grand: true,
    cartes: [
      { couleur: "warn", icone: "pill", texte: "Médicament de 8 h" },
      { couleur: "health", icone: "calendar", texte: "14:30 · Médecin" },
    ],
  },
};

export const viePrivee = {
  intro:
    "Un visage est une donnée personnelle sensible, et la salle de bain est une pièce intime. La protection de la vie privée a guidé la conception dès le premier jour.",
  colonnes: [
    {
      titre: "Ce que le miroir voit",
      icone: "eye",
      texte: "Une image de petite taille, seulement quand quelqu'un est présent. Elle est analysée puis effacée en une fraction de seconde.",
    },
    {
      titre: "Ce qu'il garde",
      icone: "lock",
      texte: "Une suite de 128 nombres par visage, chiffrée. Elle ne permet pas de reconstituer une photo.",
    },
    {
      titre: "Ce qu'il ne garde jamais",
      icone: "nocamera",
      texte: "Aucune photo, aucune vidéo. Aucune image ni aucun visage n'est envoyé sur Internet.",
    },
  ],
  faq: [
    {
      q: "Le miroir enregistre-t-il des photos ?",
      r: "Non. Chaque image est analysée en mémoire puis effacée. Même pendant la création du profil, seules des suites de nombres sont conservées.",
    },
    {
      q: "Mes données partent-elles sur Internet ?",
      r: "Non. La reconnaissance se fait sur un ordinateur de la maison. Seules la météo et l'agenda viennent d'Internet, en lecture seule.",
    },
    {
      q: "Que voit une personne qui n'a pas de profil ?",
      r: "L'heure, la date, la météo et la mention « Mode invité ». Au moindre doute, le miroir n'affiche aucune donnée personnelle.",
    },
    {
      q: "Et si quelqu'un arrive derrière moi ?",
      r: "Les cartes disparaissent et le miroir demande s'il faut les garder. Sans réponse au bout de 8 secondes, elles restent masquées.",
    },
    {
      q: "Comment supprimer mon profil ?",
      r: "Depuis votre téléphone, avec votre code. Vos empreintes, vos rappels et votre lien d'agenda sont effacés en une seule fois.",
    },
    {
      q: "Qui peut tester le prototype ?",
      r: "Des adultes volontaires, après avoir lu et accepté le texte de consentement. Les données de test sont supprimées à la fin du projet.",
    },
  ],
};

export const chiffres = [
  { valeur: "0", libelle: "photo enregistrée" },
  { valeur: "128", libelle: "nombres gardés par visage" },
  { valeur: "< 2 s", libelle: "pour vous reconnaître" },
  { valeur: "< 10 s", libelle: "pour tout effacer après votre départ" },
];

export const histoire = [
  { date: "Octobre 2026", titre: "Étude et cahier des charges fonctionnel", fait: true },
  { date: "Novembre 2026", titre: "Identité visuelle et cahier des charges technique", fait: true },
  { date: "Déc. 2026 - janv. 2027", titre: "Prototype sur tablette et tests avec des volontaires", fait: false, temps_fort: true },
  { date: "2027", titre: "Intégration derrière un miroir sans tain, si les tests sont concluants", fait: false },
];

export const equipe = [
  { nom: "Carole Bonou", role: "Logiciel et intelligence", detail: "Reconnaissance faciale, développement, données" },
  { nom: "Clarita Semassou", role: "Utilisateurs et conception", detail: "Enquêtes, personas, design d'interface, tests" },
  { nom: "Célia Houessou", role: "Prototype et pilotage", detail: "Intégration, gestion de projet, identité visuelle, communication" },
];

export const participer = {
  intro:
    "Le prototype a besoin de vous. Nous cherchons des adultes volontaires pour essayer le miroir et nous dire ce qu'ils en pensent.",
  points: [
    "Une séance courte : quelques passages devant le miroir, puis un court questionnaire.",
    "Vous créez un profil temporaire après avoir lu et accepté le texte de consentement.",
    "Votre profil et vos empreintes sont supprimés à la fin de la séance, devant vous.",
  ],
};

export const presse = {
  texte:
    "Vous êtes journaliste ? Contactez-nous : dossier de presse, photos en haute définition, teaser vidéo et logo sur demande.",
  // Ajoutez ici des documents à télécharger (fichiers à placer dans public/presse/).
  // Exemple : { titre: "Dossier de presse", detail: "PDF · 10 pages", fichier: "presse/dossier-de-presse.pdf" }
  documents: [],
};

// Récit au défilement : chaque étape pilote l'écran du miroir.
export const recit = {
  surtitre: "Une matinée avec le miroir",
  titre: "7 h 28, salle de bain",
  etapes: [
    { heure: "7:28", etat: "veille", titre: "Personne n'est là", texte: "L'écran reste noir. La caméra ne prend aucune image tant que personne n'entre." },
    { heure: "7:30", etat: "accueil", titre: "Justine entre", texte: "Le capteur de présence réveille l'écran : l'heure et la météo, pour tout le monde." },
    { heure: "7:30", etat: "detection", titre: "Un visage apparaît", texte: "La caméra repère un visage. Quatre coins bleus s'affichent autour." },
    { heure: "7:30", etat: "reconnu", titre: "Reconnue en moins de 2 secondes", texte: "Le visage correspond à un profil du foyer : les coins deviennent verts." },
    { heure: "7:31", etat: "profil", titre: "Sa journée, rien qu'à elle", texte: "« Bonjour Justine ». Sa réunion de 9 h, un dossier à signer. Elle n'a rien touché." },
    { heure: "7:33", etat: "partage", titre: "Son fils entre", texte: "Deux visages : les cartes se masquent aussitôt et le miroir demande s'il faut les garder." },
    { heure: "7:36", etat: "veille", titre: "Elle s'en va", texte: "Moins de dix secondes après son départ, tout s'efface. L'écran redevient noir." },
  ],
};
