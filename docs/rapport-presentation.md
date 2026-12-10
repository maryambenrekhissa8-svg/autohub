# Rapport de présentation – AutoHub

Module : Intégration Web – IIT Sfax
Équipe : Mariem Ben Rekhissa, Eya Medhioub, Farah Dhib, Malek Fourati
Dépôt : https://github.com/maryambenrekhissa8-svg/autohub
Date : décembre 2026

---

## 1. Le projet

**AutoHub** est un site qui aide une personne à choisir une voiture vendue en Tunisie. Elle peut parcourir un catalogue de 14 modèles, filtrer selon son budget en dinars, ouvrir la fiche d'un modèle, comparer jusqu'à trois voitures et garder ses préférées en favoris.

**Contrainte du module :** HTML, CSS et JavaScript natifs uniquement, sans framework, sans bibliothèque et sans serveur. Durée : 15 jours.

**Public visé :** un acheteur tunisien qui compare des modèles neufs avant de se rendre chez un concessionnaire.

## 2. Organisation du travail

Le projet a été découpé en 10 étapes :

| Étape | Contenu |
|---|---|
| 1 | Mise en place : dépôt GitHub, branches `main` et `develop`, règles de travail |
| 2 | Cahier des charges (`docs/cdc/`) |
| 3 | Ressources : relevé des voitures et des prix, photos, polices, icônes |
| 4 | Design system : couleurs, typographie, espacements, mode sombre |
| 5 | Composants : boutons, badges, carte voiture, en-tête, pied de page, formulaire |
| 6 | Les 6 pages HTML |
| 7 | Données JSON et images optimisées |
| 8 | JavaScript : filtres, fiche, comparateur, favoris, formulaire, thème |
| 9 | Accessibilité et tests |
| 10 | Captures, rapports, version finale, préparation de l'oral |

**Méthode Git :**
- `main` contient la version finale et elle est protégée ; `develop` reçoit le travail de l'équipe.
- Chaque tâche se fait sur sa propre branche (`feat/…`, `fix/…`, `test/…`).
- Chaque branche passe par une pull request vers `develop`, relue et approuvée par un autre membre avant la fusion (relecture croisée).
- Chaque membre a fait ses commits depuis son propre compte. L'historique compte plus de 40 pull requests.

## 3. Fonctionnalités

| Page | Fonctionnalités |
|---|---|
| Accueil | Recherche rapide vers le catalogue, accès par catégorie, mise en avant de modèles |
| Catalogue | Recherche sans tenir compte des accents, filtres (catégorie, énergie, budget, disponibilité en Tunisie), tri, filtres gardés dans l'adresse de la page, bouton Réinitialiser |
| Fiche véhicule | Page unique remplie selon `?id=`, prix en DT, caractéristiques, atouts, 3 véhicules similaires, message si le modèle n'existe pas |
| Comparateur | Jusqu'à 3 voitures, tableau des caractéristiques, badge « Meilleur » sur la meilleure valeur de chaque ligne, sélection mémorisée |
| Favoris | Liste enregistrée sur l'appareil, vue grille ou liste, confirmation avant de retirer un favori |
| Contact | Formulaire vérifié en direct (nom, e-mail, message, consentement), messages d'erreur clairs, pré-rempli depuis une fiche (« Demander un essai ») |
| Toutes | Mode clair / sombre mémorisé, menu mobile, compteur de favoris, annonces pour les lecteurs d'écran |

## 4. Les données

- **14 voitures** réparties en 5 catégories : 3 citadines, 4 compactes, 2 berlines, 3 SUV, 2 sportives.
- Énergies : 8 essence, 5 hybrides, 1 électrique.
- **Prix en dinars tunisiens**, relevés le 02/12/2026 sur automobile.tn (rubrique Neuf) pour les modèles vendus en Tunisie. Pour les autres modèles, les caractéristiques viennent des fiches des constructeurs et le prix n'est pas affiché.
- Fichier `data/vehicules.json` : un bloc `meta` (devise, date, source, avertissement) et un tableau `vehicules` (id, marque, modèle, catégorie, énergie, prix, puissance, accélération, vitesse maximale, consommation, autonomie, boîte, places, coffre, description, atouts).

## 5. Design system

La documentation est dans `docs/design-system.html` et `docs/composants.html`.

- **Tokens sur deux niveaux :** des valeurs de base (par exemple `--orange-700`), puis des noms qui décrivent leur rôle (par exemple `--color-accent`). Le mode sombre ne change que le second niveau.
- **Couleur d'accent :** orange `#c2410c` en mode clair, choisi pour son contraste de 5,2:1 sur fond blanc (le minimum demandé est 4,5:1).
- **Typographie :** Space Grotesk pour les titres, Inter pour le texte, hébergées dans le projet (woff2).
- **Mode sombre :** il suit le réglage de l'appareil (`prefers-color-scheme`), et l'utilisateur peut le changer avec le bouton ☀/🌙. Le choix est mémorisé.
- **Composants** nommés en BEM : `.car-card`, `.car-card__title`, `.btn--primary`…

## 6. Architecture technique

**CSS**
- `main.css` déclare l'ordre des couches : `@layer reset, tokens, base, layout, components, utilities`. Une règle d'une couche plus haute gagne toujours, sans surenchère de sélecteurs.
- Un fichier par composant et un fichier par page.
- Mobile d'abord, avec deux points de rupture (48em et 64em).
- La carte voiture utilise une **container query** : elle s'adapte à la largeur de sa colonne et non à celle de l'écran, ce qui permet de l'utiliser dans le catalogue, les favoris et les véhicules similaires.

**JavaScript**
- Modules ES (`import` / `export`). `main.js` est commun à toutes les pages, et chaque page a son propre script.
- `store.js` gère le `localStorage` (favoris, comparateur limité à 3, thème, vue) et prévient les autres scripts par un événement personnalisé.
- Délégation d'événements : un seul écouteur gère tous les boutons ❤️ et Comparer.
- `data.js` charge le JSON une seule fois et formate les nombres et les prix en français (`Intl.NumberFormat`).
- Sans JavaScript, les pages restent lisibles : les boutons qui ont besoin du JavaScript sont cachés par défaut (`hidden`) et affichés seulement si le script démarre.

## 7. Images et performance

- Photos des 14 modèles détourées (fond transparent) et mises au même format.
- Chaque image existe en **AVIF** et **WebP**, en 600 et 1200 px de large. Le navigateur choisit le meilleur format et la bonne taille avec `<picture>`, `srcset` et `sizes`.
- Poids : 5,8 Mo pour les 14 PNG d'origine, contre environ 670 Ko pour l'ensemble des fichiers AVIF.
- L'image principale de la page se charge en priorité (`fetchpriority="high"`). Les autres images se chargent seulement quand on s'en approche (`loading="lazy"`).

## 8. Accessibilité

Objectif : **WCAG 2.2 niveau AA**.

- Lien « Aller au contenu », premier élément atteint avec la touche Tab.
- Contour de focus orange toujours visible.
- Structure de titres logique, fil d'Ariane, attribut `lang="fr"`.
- Boutons d'état avec `aria-pressed` (favori, comparer, vue).
- Annonces vocales (`aria-live`) : « ajouté aux favoris », nombre de résultats…
- Formulaire : messages d'erreur reliés aux champs, `aria-invalid`, focus placé sur la première erreur.
- Confirmation avec `<dialog>` : focus gardé dans la fenêtre, fermeture avec Échap.
- Animations réduites si l'utilisateur le demande (`prefers-reduced-motion`).

## 9. Tests et résultats

Rapports détaillés : `docs/tests/`. Captures : `docs/captures/tests/`.

| Test | Pages | Résultat |
|---|---|---|
| axe DevTools / Lighthouse (clair, sombre, mobile) | les 6 pages | 0 problème / score 100 |
| Validateur W3C HTML | les 6 pages | 0 erreur ; seuls restent des avertissements `role="list"` voulus (Safari ne lit plus une liste sans puces comme une liste) |
| Validateur W3C CSS | tout le CSS | 3 erreurs connues : `container-type`, `container-name`, `@container` (CSS standard que le validateur ne reconnaît pas encore) |
| Clavier | les 6 pages | ordre logique, focus visible, menu et fenêtre fermés avec Échap |
| Sans JavaScript | les 6 pages | contenu lisible, aucun bouton inutile |
| Écrans | de 360 à 1920 px | pas de défilement horizontal |

**Corrections faites grâce aux tests :**
- `.container` réécrit dans `layout.css`, car le validateur CSS refusait `width: min(100% - …)`.
- `<section>` sans titre remplacée par `<div>` dans `vehicule.html`.
- Débordement horizontal sur mobile corrigé (grille et menu).
- Images déformées, fenêtre de confirmation mal placée, en-tête sur ordinateur : corrigés pendant les étapes 5 à 8.

## 10. Difficultés rencontrées

| Difficulté | Solution |
|---|---|
| Fichiers extraits d'un zip dans un sous-dossier en trop | Déplacement avec `git mv`, pull request de nettoyage, consigne d'extraction commune |
| Pull requests ouvertes vers `main` au lieu de `develop` | Changement de la base de la pull request |
| Commit fait sur `develop` au lieu de la branche de travail | Fusion dans la bonne branche, puis remise à niveau de `develop` |
| Éditeur Vim ouvert pendant une fusion | Réglage de VS Code comme éditeur de Git |
| Fichiers non suivis qui bloquent `git pull` | `git clean` après vérification |
| JavaScript qui ne marchait pas chez un membre | Il testait sur une branche ancienne : test toujours sur `develop` à jour |
| Erreurs 404 dans la console pendant l'analyse axe | Venaient de l'extension, pas du site (console vide sans axe) |

## 11. Bilan et améliorations possibles

**Ce que le projet nous a appris :** organiser le CSS d'un site entier, écrire du JavaScript en modules, rendre un site accessible et le vérifier avec des outils, travailler à plusieurs avec Git (branches, pull requests, relecture, conflits).

**Améliorations possibles :**
- Un vrai serveur pour le formulaire de contact (aujourd'hui, l'envoi est seulement simulé).
- Plus de modèles, et des prix mis à jour automatiquement.
- Une page de comparaison partageable par lien (déjà possible avec `?v1=…&v2=…`, mais sans bouton « Partager »).
- Une version en arabe.

## 12. Captures d'écran et fonctionnalités

Les captures montrent chaque page sur ordinateur et sur mobile. Les modes clair et sombre sont tous les deux représentés. Fichiers : `docs/captures/final/`.

### 12.1 Accueil (mode clair)

![Accueil sur ordinateur](captures/final/accueil-desktop.png)
![Accueil sur mobile](captures/final/accueil-mobile.png)

Bannière avec un champ de recherche rapide qui envoie vers le catalogue, accès direct aux 5 catégories avec le nombre de modèles, 3 modèles à la une et les avantages du site. Sur ordinateur, la bannière est sur deux colonnes ; sur mobile, tout est empilé et le menu se replie derrière le bouton ☰.

### 12.2 Catalogue (mode clair)

![Catalogue sur ordinateur](captures/final/catalogue-desktop.png)
![Catalogue sur mobile](captures/final/catalogue-mobile.png)

Les 14 voitures avec leur prix en DT, leurs badges (catégorie, énergie, disponibilité) et leurs caractéristiques principales. Les filtres (recherche, catégorie, énergie, budget, disponibilité) et le tri mettent la liste à jour immédiatement, et le nombre de résultats est annoncé. Sur ordinateur, les filtres forment une colonne à gauche ; sur mobile, ils sont au-dessus de la liste.

### 12.3 Fiche véhicule

![Fiche véhicule sur ordinateur](captures/final/vehicule-desktop.png)
![Fiche véhicule sur mobile](captures/final/vehicule-mobile.png)

Une seule page, remplie selon le modèle choisi (`vehicule.html?id=…`) : photo, prix et date du relevé, boutons « Demander un essai », Favori et Comparer, présentation, points forts, fiche technique et 3 véhicules similaires.

### 12.4 Comparateur (mode clair)

![Comparateur sur ordinateur](captures/final/comparateur-desktop.png)
![Comparateur sur mobile](captures/final/comparateur-mobile.png)

Jusqu'à 3 voitures côte à côte. Pour chaque critère, la meilleure valeur reçoit le badge « Meilleur » (prix le plus bas, puissance la plus élevée, etc.). La sélection est mémorisée. Sur mobile, le tableau défile horizontalement.

### 12.5 Favoris (mode sombre)

![Favoris sur ordinateur](captures/final/favoris-desktop.png)
![Favoris sur mobile](captures/final/favoris-mobile.png)

Les voitures ajoutées avec le bouton ❤️, enregistrées sur l'appareil sans créer de compte. Affichage en grille ou en liste, compteur dans le menu, et fenêtre de confirmation avant de retirer un favori.

### 12.6 Contact (mode sombre)

![Contact sur ordinateur](captures/final/contact-desktop.png)
![Contact sur mobile](captures/final/contact-mobile.png)

Formulaire vérifié en direct : messages d'erreur clairs sous chaque champ et focus placé sur la première erreur. Il est pré-rempli quand on arrive depuis « Demander un essai ». Les coordonnées sont affichées à côté sur ordinateur, et en dessous sur mobile.

## 13. Utilisation de l'IA

Voir `docs/rapport-ia.md`.
