# Miroir magique · site vitrine

Site vitrine du **Miroir magique**, miroir connecté qui reconnaît chaque membre du foyer (Master PSM, Université Marie et Louis Pasteur).
Développé avec **React 19** et **Vite**, aux couleurs de la charte graphique du projet.

## Lancer le site

Il faut [Node.js](https://nodejs.org) 20 ou plus.

```bash
npm install      # une seule fois
npm run dev      # site en local sur http://localhost:5173
npm run build    # version finale dans le dossier dist/
npm run preview  # tester la version finale
```

## Modifier les textes

**Tous les textes sont dans `src/data/content.js`.** Pas besoin de toucher aux composants pour :

- compléter le contact presse, le courriel et les réseaux sociaux (objet `site`) ;
- modifier le texte de la section « Participer aux tests » (objet `participer`) ;
- ajouter des documents à télécharger dans l'espace presse (objet `presse`, fichiers dans `public/presse/`) ;
- modifier les questions fréquentes, les étapes, les personas, l'équipe…

Les valeurs entre crochets `[ ]` sont à compléter.

## Le formulaire d'inscription aux tests

Le site n'a pas de serveur. Deux possibilités, à régler dans `src/data/content.js` :

1. **`formEndpoint`** : l'adresse d'un service de formulaires (Formspree, Basin, Netlify Forms…).
   Les inscriptions arrivent alors par courriel à l'équipe.
2. **`contactEmail`** seul : le bouton ouvre la messagerie du visiteur avec un courriel prérempli.

Tant qu'aucun des deux n'est rempli, le formulaire affiche que les inscriptions ouvriront bientôt.

## Organisation du code

```
src/
  data/content.js          tous les textes et réglages (dont le récit « recit »)
  hooks.js                 animations : apparitions, compteurs, progression, reflets, inclinaison 3D
  components/
    MirrorScreen.jsx       écran du miroir, piloté par un état (veille, profil, partage…)
    MirrorDemo.jsx         démonstration interactive en haut de page
    Story.jsx              récit au défilement : l'écran change d'état à chaque étape
    Empreinte.jsx          animation « 128 nombres, pas une photo »
    Header.jsx             en-tête et menu mobile
    Sections.jsx           accueil, principe, situations, vie privée, projet, équipe, presse, pied de page
    Participer.jsx         section « Participer aux tests » et formulaire d'inscription
    Icon.jsx               icônes au trait
  styles/global.css        charte graphique (couleurs, polices, composants)
public/
  logo.png
```

## La démonstration interactive

Elle reprend le diagramme d'états du cahier des charges : veille, accueil (heure et météo), visage détecté
(coins bleus), reconnu (coins verts), profil, mode invité, question de partage avec masquage automatique
après 8 secondes. Les boutons « Justine », « Jeanne », « Quelqu'un arrive » et « Invité » rejouent chaque
scénario ; les cartes de la section « Situations » y renvoient aussi.

## Animations

- titre qui apparaît mot par mot, halos lumineux, reflet qui suit la souris ;
- écran du miroir légèrement incliné en 3D sous la souris ;
- bande défilante avec la signature ;
- récit « 7 h 28, salle de bain » : l'écran reste fixe pendant que les étapes défilent ;
- coins de reconnaissance (bleus puis verts) au survol des cartes ;
- compteurs animés, frise qui se remplit au défilement, barre de progression dans l'en-tête.

Toutes les animations s'arrêtent si l'ordinateur ou le téléphone demande de réduire les animations.

## Thème clair ou sombre

Le bouton soleil / lune de l'en-tête bascule entre les deux thèmes ; le choix est retenu pour les visites suivantes.
L'écran du miroir reste toujours noir, comme le vrai produit. Les couleurs du thème clair sont dans
`src/styles/global.css`, bloc `:root[data-theme="light"]`.

## Charte graphique appliquée

| Élément | Valeur |
|---|---|
| Fond | `#000000`, cartes `#141414`, bordures `#2E2E2E` |
| Texte | `#F2F2EF` |
| Accent unique | `#5B9BFF` |
| États | validé `#4ADE80`, rappel `#F5B544`, santé `#FF7A6E` |
| Polices | Atkinson Hyperlegible Next (texte, interface du miroir), Montserrat (titres) |

Les polices sont fournies par les paquets `@fontsource` : le site fonctionne sans appel à Google Fonts.

## Mettre en ligne

Le contenu de `dist/` peut être déposé tel quel sur n'importe quel hébergement statique
(GitHub Pages, Netlify, Vercel, hébergement de l'université). Le site fonctionne aussi dans un sous-dossier.

## Accessibilité

Lien d'évitement, navigation au clavier, contrastes élevés, zones tactiles d'au moins 44 px,
annonce des changements d'état de la démonstration aux lecteurs d'écran,
et animations réduites si le système le demande.
