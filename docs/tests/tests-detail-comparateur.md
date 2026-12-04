# Rapport de tests – Fiche détail (vehicule.html) et comparateur (comparateur.html)

Testé par : Farah Dhib – date : 04/12/2026
Navigateur : Chrome (extension axe DevTools, axe-core 4.13.0)

## 1. Accessibilité automatique (axe DevTools, WCAG 2.2 AA)

| Page | Mode clair | Mode sombre | Mobile (390 px) |
|---|---|---|---|
| vehicule.html | 0 | 0 | 0 |
| comparateur.html | 0 | 0 | 0 |

Captures : `docs/captures/tests/axe-vehicule.png` et `docs/captures/tests/axe-comparateur.png`

## 2. Validateur W3C HTML (validator.w3.org)

| Page | Erreurs | Avertissements |
|---|---|---|
| vehicule.html | 0 | 8 (role="list", voulus) |
| comparateur.html | 0 | 4 (role="list", voulus) |

Remarque : l'avertissement « The list role is unnecessary for element ul » est volontaire. Le CSS enlève les puces des listes (`list-style: none`), et Safari (VoiceOver) ne les annonce alors plus comme des listes. `role="list"` corrige ce comportement.

## 3. Validateur W3C CSS (jigsaw.w3.org/css-validator)

Résultat : testé par Mariem Ben Rekhissa (même CSS pour tout le site), voir `tests-accueil.md`.

Erreurs attendues : `container-type`, `container-name` et `@container` dans `car-card.css` (container query). C'est du CSS standard (CSS Containment Module Level 3), reconnu par tous les navigateurs actuels, mais le validateur ne le connaît pas encore.

## 4. Clavier (sans souris)

| Vérification | OK / Problème |
|---|---|
| Tab : le lien « Aller au contenu » apparaît en premier | OK |
| Tous les liens et boutons sont atteignables avec Tab | OK |
| Le contour orange (focus) est toujours visible | OK |
| L'ordre de tabulation suit l'ordre visuel | OK |
| Entrée / Espace activent les boutons | OK |

## 5. Sans JavaScript

(Outils → Ctrl + Shift + P → « Disable JavaScript », puis recharger la page)

| Vérification | OK / Problème |
|---|---|
| Le contenu principal reste lisible | OK |
| Les liens du menu fonctionnent | OK |
| Aucun bouton inutile n'est affiché | OK |

## 6. Écrans (outils → icône téléphone/tablette)

| Largeur | OK / Problème |
|---|---|
| Mobile 390 px | OK |
| Tablette 768 px | OK |
| Ordinateur 1280 px | OK |
| Pas de barre de défilement horizontale | OK |

## 7. Problèmes trouvés et corrections

| Problème | Correction | Commit |
|---|---|---|
| Avertissement W3C « Section lacks heading » sur vehicule.html | `<section class="page-header">` remplacé par `<div class="page-header">` | test(detail-comparateur) |
| La console affiche des erreurs 404 (tokens.css…) pendant l'analyse axe | Aucune : elles viennent de l'extension axe (axe.js), pas du site | – |
| La console d'Edge affiche « [Intervention] Images loaded lazily » | Aucune : information normale due à loading="lazy" (voulu pour la performance) | – |