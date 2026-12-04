# Rapport de tests – Accueil (index.html) + éléments communs (en-tête, menu, thème, pied de page)

Testé par : Mariem Ben Rekhissa – date : 04/12/2026
Navigateur : Chrome (extension axe DevTools, axe-core 4.13.0)

## 1. Accessibilité automatique (axe DevTools, WCAG 2.2 AA)

| Page | Mode clair | Mode sombre | Mobile (390 px) |
|---|---|---|---|
| index.html | 0 | 0 | 0 |

Capture : `docs/captures/tests/axe-accueil.png`

## 2. Validateur W3C HTML (validator.w3.org)

| Page | Erreurs | Avertissements |
|---|---|---|
| index.html | 0 | 9 (role="list", voulus) |

Remarque : l'avertissement « The list role is unnecessary for element ul » est volontaire. Le CSS enlève les puces des listes (`list-style: none`), et Safari (VoiceOver) ne les annonce alors plus comme des listes. `role="list"` corrige ce comportement.

Capture : `docs/captures/tests/w3c-html-accueil.png`

## 3. Validateur W3C CSS (jigsaw.w3.org/css-validator)

Résultat : 3 erreurs, toutes dans `car-card.css`. Aucune erreur dans les autres fichiers CSS (après la correction de `.container` dans layout.css par Malek).

Erreurs attendues : `container-type`, `container-name` et `@container` dans `car-card.css` (container query). C'est du CSS standard (CSS Containment Module Level 3), reconnu par tous les navigateurs actuels, mais le validateur ne le connaît pas encore. On les garde : la carte s'adapte à la largeur de sa colonne, pas à celle de l'écran.

Capture : `docs/captures/tests/w3c-css.png`

## 4. Clavier (sans souris)

| Vérification | OK / Problème |
|---|---|
| Tab : le lien « Aller au contenu » apparaît en premier | OK |
| Tous les liens et boutons sont atteignables avec Tab | OK |
| Le contour orange (focus) est toujours visible | OK |
| L'ordre de tabulation suit l'ordre visuel | OK |
| Entrée / Espace activent les boutons | OK |
| Menu mobile : s'ouvre et se ferme au clavier, Échap le ferme | OK |

Capture : `docs/captures/tests/clavier-accueil.png`

## 5. Sans JavaScript

(Outils → Ctrl + Shift + P → « Disable JavaScript », puis recharger la page)

| Vérification | OK / Problème |
|---|---|
| Le contenu principal reste lisible | OK |
| Les liens du menu fonctionnent | OK (le menu reste affiché en entier) |
| Aucun bouton inutile n'est affiché | OK (le bouton du thème est caché) |

## 6. Écrans (outils → icône téléphone/tablette)

| Largeur | OK / Problème |
|---|---|
| Mobile 390 px | OK |
| Tablette 768 px | OK |
| Ordinateur 1280 px | OK |
| Pas de barre de défilement horizontale | OK |

Capture : `docs/captures/tests/mobile-menu.png`

## 7. Problèmes trouvés et corrections

| Problème | Correction | Commit |
|---|---|---|
| La console affiche 21 erreurs 404 (tokens.css, components/icon.css…) pendant l'analyse axe | Aucune : elles viennent de l'extension axe (axe.js), qui cherche les @import de main.css au mauvais endroit. Sans axe, la console n'a aucune erreur | – |
| Captures de l'équipe mal rangées (dossier `testes`, noms en `.png.png`) | Déplacées et renommées avec `git mv` | fix(captures) |