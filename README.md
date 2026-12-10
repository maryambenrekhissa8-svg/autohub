# AutoHub

Plateforme de découverte et de comparaison de voitures vendues en Tunisie.
Projet de groupe du module **Intégration Web** (IIT Sfax), réalisé en 15 jours en **HTML, CSS et JavaScript natifs**, sans framework ni serveur.

## Fonctionnalités

| Page | Ce qu'on peut faire |
|---|---|
| Accueil (`index.html`) | Recherche rapide, accès par catégorie, sélection de modèles |
| Catalogue (`catalogue.html`) | 14 modèles, recherche, filtres (catégorie, énergie, budget, disponibilité), tri |
| Fiche véhicule (`vehicule.html?id=…`) | Caractéristiques, prix en dinars, atouts, véhicules similaires |
| Comparateur (`comparateur.html`) | Jusqu'à 3 voitures côte à côte, meilleure valeur mise en avant |
| Favoris (`favoris.html`) | Voitures enregistrées sur l'appareil, vue grille ou liste |
| Contact (`contact.html`) | Formulaire validé en direct (demande d'essai, information) |

Partout : mode clair / sombre, menu mobile, site utilisable au clavier et sans JavaScript.

## Lancer le projet

1. Cloner le dépôt :
   ```
   git clone https://github.com/maryambenrekhissa8-svg/autohub.git
   ```
2. Ouvrir le dossier dans VS Code.
3. Clic droit sur `index.html` → **Open with Live Server**.

Un serveur local est nécessaire : les pages chargent `data/vehicules.json` avec `fetch`, ce qui ne fonctionne pas en ouvrant le fichier directement (`file://`).

## Structure

```
autohub/
├── index.html, catalogue.html, vehicule.html, comparateur.html, favoris.html, contact.html
├── css/
│   ├── main.css          (point d'entrée : @layer + @import)
│   ├── tokens.css        (couleurs, espacements, typographie, mode sombre)
│   ├── reset.css, base.css, layout.css, utilities.css, fonts.css
│   ├── components/       (button, badge, header, footer, car-card, form, page-header, toast, icon)
│   └── pages/            (un fichier par page)
├── js/
│   ├── theme-init.js     (applique le thème avant l'affichage)
│   ├── main.js           (point d'entrée commun)
│   ├── modules/          (data, store, carte, nav, theme, announcer)
│   └── pages/            (catalogue, vehicule, comparateur, favoris, contact)
├── data/vehicules.json   (14 voitures, prix en DT)
├── assets/
│   ├── fonts/            (Inter, Space Grotesk en woff2)
│   ├── icons/sprite.svg  (icônes)
│   └── img/vehicules/    (PNG détourés + versions AVIF et WebP en 600 et 1200 px)
└── docs/                 (cahier des charges, design system, tests, rapports, captures)
```

## Choix techniques

- **CSS** : couches `@layer`, tokens sur deux niveaux (primitifs puis sémantiques), nommage BEM, mobile d'abord, container query sur la carte voiture.
- **JavaScript** : modules ES, délégation d'événements, `localStorage` pour le thème, les favoris et le comparateur, zone `aria-live` pour annoncer les actions.
- **Images** : `<picture>` avec AVIF puis WebP, `srcset` et `sizes`, chargement différé sauf l'image principale.
- **Accessibilité** : objectif WCAG 2.2 AA, lien « Aller au contenu », focus visible, contraste vérifié, fenêtre de confirmation avec `<dialog>`.

## Tests

Résultats détaillés dans `docs/tests/` et captures dans `docs/captures/tests/`.

| Test | Résultat |
|---|---|
| axe DevTools / Lighthouse (6 pages, clair, sombre, mobile) | 0 problème / 100 |
| Validateur W3C HTML | 0 erreur (avertissements `role="list"` voulus) |
| Validateur W3C CSS | 3 erreurs connues : container query non reconnue par le validateur |
| Clavier, sans JavaScript, écrans de 360 à 1920 px | OK |
|Captures finales des 6 pages (ordinateur et mobile) : `docs/captures/final/`. 


## Données

Prix et fiches techniques relevés le 02/12/2026 sur automobile.tn (modèles vendus en Tunisie) et sur les fiches des constructeurs pour les autres. Prix indicatifs, ce n'est pas une offre commerciale.

## Équipe

| Membre | Compte GitHub |
|---|---|
| Mariem Ben Rekhissa | maryambenrekhissa8-svg |
| Eya Medhioub | eya-medhioub |
| Farah Dhib | farahdhib03 |
| Malek Fourati | Malekfouratii |.

## Organisation Git

- `main` : version finale, protégée.
- `develop` : intégration du travail.
- Une branche par tâche (`feat/…`, `fix/…`, `test/…`), une pull request vers `develop`, relue et approuvée par un autre membre avant la fusion.

## Utilisation de l'IA

Le projet a été réalisé avec l'aide de Claude (Anthropic). Le détail de ce qui a été généré, et de la façon dont l'équipe l'a vérifié, se trouve dans `docs/rapport-ia.md`.
