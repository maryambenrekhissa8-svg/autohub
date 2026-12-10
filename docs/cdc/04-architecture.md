# 4. Architecture technique

## 4.1 Contraintes

- HTML5, CSS3 et JavaScript natif (modules ES), **sans framework ni bibliothèque**
- **Pas de backend** : les données des voitures sont stockées dans `data/vehicules.json`
- **2 polices maximum** (Inter pour le texte, Space Grotesk pour les titres) et des icônes SVG
- Travail en groupe versionné avec **Git et GitHub** (branches, pull requests, relecture croisée)

## 4.2 Organisation des dossiers

```
autohub/
├── index.html, catalogue.html, vehicule.html,
│   comparateur.html, favoris.html, contact.html
├── css/
│   ├── main.css          → point d'entrée : ordre des couches (@layer) et imports
│   ├── fonts.css         → déclaration des polices (@font-face)
│   ├── reset.css         → remise à zéro des styles du navigateur
│   ├── tokens.css        → variables de couleurs, tailles, espacements, mode sombre
│   ├── base.css          → styles des balises HTML
│   ├── layout.css        → conteneur, grilles et mises en page
│   ├── utilities.css     → petites classes utilitaires
│   ├── components/       → un fichier par composant (bouton, badge, carte, en-tête…)
│   └── pages/            → un fichier par page (accueil, catalogue, vehicule…)
├── js/
│   ├── theme-init.js     → applique le thème avant l'affichage (évite le flash blanc)
│   ├── main.js           → point d'entrée commun à toutes les pages
│   ├── modules/          → modules communs
│   └── pages/            → un module par page
├── data/vehicules.json   → données des 14 voitures
├── assets/
│   ├── fonts/            → polices Inter et Space Grotesk (woff2)
│   ├── icons/            → sprite d'icônes SVG
│   └── img/vehicules/    → photos des voitures (PNG transparent + AVIF et WebP)
└── docs/                 → livrables (cahier des charges, rapports, tests, captures)
```

## 4.3 Organisation du CSS

- **Couches `@layer`** : reset → tokens → base → layout → components → utilities. Une couche placée plus loin dans l'ordre l'emporte toujours sur les précédentes, ce qui évite les conflits de styles.
- **Design tokens sur 2 niveaux** :
  - niveau 1 (primitifs) : les valeurs brutes, par exemple `--orange-700: #c2410c` ;
  - niveau 2 (sémantiques) : le rôle dans l'interface, par exemple `--color-accent: var(--orange-700)`.

  Les composants n'utilisent que le niveau 2. Le mode sombre change seulement ces variables (par exemple `--color-accent: var(--orange-400)`).
- **Nommage BEM** : bloc, élément, modificateur. Exemples : `.car-card`, `.car-card__title`, `.btn--primary`.
- **Mobile-first** : on écrit d'abord le style mobile, puis on ajoute des media queries pour les grands écrans (48em et 64em), avec Flexbox, Grid, des unités fluides (`clamp()`) et une **container query** sur la carte véhicule.

## 4.4 Modules JavaScript

Chaque page charge `theme-init.js`, puis `main.js` (commun à toutes les pages), puis son propre module dans `js/pages/`.

| Fichier | Rôle |
|---|---|
| `js/theme-init.js` | Applique le thème mémorisé avant l'affichage de la page |
| `js/main.js` | Point d'entrée commun : affiche les éléments réservés au JavaScript, lance le menu, le thème et les boutons Favori / Comparer |
| `js/modules/nav.js` | Menu mobile (ouvrir, fermer, touche Échap) |
| `js/modules/theme.js` | Bouton mode clair / sombre, choix mémorisé |
| `js/modules/store.js` | Favoris et comparateur enregistrés dans le navigateur (`localStorage`) |
| `js/modules/data.js` | Chargement du fichier JSON et formatage des prix et des nombres |
| `js/modules/carte.js` | Création d'une carte véhicule (favoris, véhicules similaires) |
| `js/modules/announcer.js` | Messages pour les lecteurs d'écran (`aria-live`) et notifications |
| `js/pages/catalogue.js` | Recherche, filtres et tri |
| `js/pages/vehicule.js` | Affichage de la fiche d'un véhicule (`?id=`) et des véhicules similaires |
| `js/pages/comparateur.js` | Tableau comparatif et badge « Meilleur » |
| `js/pages/favoris.js` | Liste des favoris, vue grille / liste, confirmation avant suppression |
| `js/pages/contact.js` | Validation du formulaire |

## 4.5 Données

Le fichier `vehicules.json` contient un bloc `meta` (devise, date du relevé, source, avertissement) et la liste des 14 voitures. Chaque voiture contient : identifiant, marque, modèle, catégorie, énergie, disponibilité en Tunisie, prix en dinars tunisiens (DT, vide si le modèle n'est pas vendu en Tunisie), puissance, accélération 0-100 km/h, vitesse maximale, consommation ou autonomie, boîte de vitesses, nombre de places, volume du coffre, description et points forts. Les prix ont été relevés sur automobile.tn le 02/12/2026. L'identifiant de chaque voiture correspond au nom de sa photo (par exemple `kia-sportage` → `kia-sportage.png`).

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
