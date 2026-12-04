# Rapport de tests – Catalogue (catalogue.html)

Testé par : Eya Medhioub – date : 04/12/2026
Navigateur : Microsoft Edge (Lighthouse, catégorie Accessibilité, moteur axe-core)

## 1. Accessibilité automatique (Lighthouse / axe-core, WCAG 2.2 AA)

| Page | Mode clair | Mode sombre | Mobile (390 px) |
|---|---|---|---|
| catalogue.html | 100/100 | 100/100 | 100/100 |

Capture : `docs/captures/tests/axe-catalogue.png`

## 2. Validateur W3C HTML (validator.w3.org)

| Page | Erreurs | Avertissements |
|---|---|---|
| catalogue.html | 0 | 19 (role="list", voulus) |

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

(Outils → Ctrl + Shift + P → « Désactiver JavaScript », puis recharger la page)

| Vérification | OK / Problème |
|---|---|
| Le contenu principal reste lisible | OK (les 14 voitures restent affichées) |
| Les liens du menu fonctionnent | OK |
| Aucun bouton inutile n'est affiché | OK (les boutons Favori / Comparer sont cachés) |

Capture : `docs/captures/tests/catalogue-sans-js.png`

## 6. Écrans (outils → icône téléphone/tablette)

| Largeur | OK / Problème |
|---|---|
| Mobile 390 px | OK |
| Tablette 768 px | OK |
| Ordinateur 1280 px | OK |
| Pas de barre de défilement horizontale | OK |

Filtre « SUV » : 3 voitures affichées (Tucson, Sportage, 3008). Capture : `docs/captures/tests/catalogue-filtre-suv.png`

## 7. Problèmes trouvés et corrections

| Problème | Correction | Commit |
|---|---|---|
| axe DevTools n'était pas installé sur Edge | Test fait avec Lighthouse (intégré à Edge, même moteur axe-core) | – |
| Les captures étaient dans un dossier `docs/captures/testes` (faute de frappe) | Déplacées dans `docs/captures/tests` | fix(captures) |