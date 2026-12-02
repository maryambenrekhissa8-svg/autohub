# 4. Architecture technique

## 4.1 Contraintes

- HTML5, CSS3 et JavaScript natif (ES modules), *sans framework ni bibliothèque*
- *Pas de backend* : les données des voitures sont stockées dans data/vehicules.json
- *2 polices maximum* (Inter pour le texte, Space Grotesk pour les titres) et des icônes SVG
- Travail en groupe versionné avec *Git et GitHub* (branches, pull requests)

## 4.2 Organisation des dossiers

autohub/
├── index.html, catalogue.html, vehicule.html,
│   comparateur.html, favoris.html, contact.html
├── css/
│   ├── main.css          → point d'entrée, importe les autres fichiers
│   ├── reset.css         → remise à zéro des styles du navigateur
│   ├── tokens.css        → variables de couleurs, tailles, espacements
│   ├── base.css          → styles des balises HTML
│   ├── layout.css        → grilles et mises en page
│   ├── components/       → un fichier par composant (bouton, carte…)
│   └── utilities.css     → petites classes utilitaires
├── js/
│   ├── main.js           → point d'entrée JavaScript
│   ├── modules/          → modules communs à toutes les pages
│   └── pages/            → un module par page
├── data/vehicules.json   → données des 14 voitures
├── assets/
│   ├── fonts/            → polices Inter et Space Grotesk (woff2)
│   ├── icons/            → sprite d'icônes SVG
│   └── img/vehicules/    → photos des voitures (PNG, fond transparent)
└── docs/                 → livrables (cahier des charges, rapports)

## 4.3 Organisation du CSS

- **Couches @layer** : reset → tokens → base → layout → components → utilities. Une couche placée plus loin dans l'ordre l'emporte toujours sur les précédentes, ce qui évite les conflits de styles.
- *Design tokens sur 2 niveaux* :
  - niveau 1 (primitifs) : les valeurs brutes, par exemple --orange-500: #f97316 ;
  - niveau 2 (sémantiques) : le rôle dans l'interface, par exemple --color-accent: var(--orange-500).
  Les composants n'utilisent que le niveau 2. Le mode sombre change seulement ces variables.
- *Nommage BEM* : bloc, élément, modificateur. Exemples : .car-card, .car-card__title, .btn--primary.
- *Mobile-first* : on écrit d'abord le style mobile, puis on ajoute des media queries pour les grands écrans, avec Flexbox, Grid, des unités fluides (clamp()) et une container query sur la carte véhicule.

## 4.4 Modules JavaScript

| Fichier | Rôle |
|---|---|
| js/main.js | Point d'entrée : lance les modules communs et celui de la page |
| js/modules/nav.js | Menu mobile (ouvrir, fermer, touche Échap) |
| js/modules/theme.js | Mode clair / sombre, choix mémorisé |
| js/modules/store.js | Favoris et comparateur enregistrés dans le navigateur (localStorage) |
| js/modules/data.js | Chargement du fichier JSON des voitures |
| js/modules/announcer.js | Messages pour les lecteurs d'écran (aria-live) et notifications |
| js/pages/catalogue.js | Recherche, filtres et tri |
| js/pages/vehicule.js | Affichage de la fiche d'un véhicule |
| js/pages/comparateur.js | Tableau comparatif |
| js/pages/favoris.js | Liste des favoris |
| js/pages/contact.js | Validation du formulaire |

## 4.5 Données

Chaque voiture du fichier vehicules.json contient : identifiant, marque, modèle, année, catégorie, énergie, prix en dinars tunisiens (DT), puissance, accélération 0-100 km/h, vitesse maximale, consommation ou autonomie, boîte de vitesses, nombre de places, volume du coffre, description et points forts. Les prix sont relevés sur des sources tunisiennes, avec leur date de relevé. L'identifiant de chaque voiture correspond au nom de sa photo (par exemple kia-sportage → kia-sportage.png).

## 4.6 Planning (15 jours)

| Jours | Étape |
|---|---|
| J1 | Mise en place : dépôt GitHub, branches, clonage |
| J2–J3 | Cahier des charges et maquettes |
| J4 | Ressources : voitures, photos, polices, icônes |
| J5 | Design system : tokens, couches, mises en page |
| J6–J7 | Composants et pages HTML |
| J8 | Données JSON et images optimisées |
| J9–J11 | JavaScript : menu, thème, filtres, détail, comparateur, favoris, formulaire |
| J12–J13 | Accessibilité et tests (axe, W3C, clavier, sans JavaScript) |
| J14–J15 | Captures, rapports, fusion finale et préparation de l'oral |