# Rapport de tests – Fiche détail (vehicule.html) et comparateur (comparateur.html)

Testé par : [prénom nom] – date : [JJ/MM/2026]
Navigateur : [Chrome / Edge / Firefox + version]

## 1. Accessibilité automatique (axe DevTools, WCAG 2.2 AA)

| Page | Mode clair | Mode sombre | Mobile (390 px) |
|---|---|---|---|
| vehicule.html | | | |
| comparateur.html | | | |

Notez le nombre de problèmes (« Issues ») trouvés. Capture : `docs/captures/tests/axe-[page].png`

## 2. Validateur W3C HTML (validator.w3.org)

| Page | Erreurs | Avertissements |
|---|---|---|
| vehicule.html | 0 | 8 (role="list", voulus) |
| comparateur.html | 0 | 4 (role="list", voulus) |


Remarque : l'avertissement « The list role is unnecessary for element ul » est volontaire. Le CSS enlève les puces des listes (`list-style: none`), et Safari (VoiceOver) ne les annonce alors plus comme des listes. `role="list"` corrige ce comportement.

## 3. Validateur W3C CSS (jigsaw.w3.org/css-validator)

Résultat : [nombre d'erreurs]

Erreurs attendues : `container-type`, `container-name` et `@container` dans `car-card.css` (container query). C'est du CSS standard (CSS Containment Module Level 3), reconnu par tous les navigateurs actuels, mais le validateur ne le connaît pas encore.

## 4. Clavier (sans souris)

| Vérification | OK / Problème |
|---|---|
| Tab : le lien « Aller au contenu » apparaît en premier | |
| Tous les liens et boutons sont atteignables avec Tab | |
| Le contour orange (focus) est toujours visible | |
| L'ordre de tabulation suit l'ordre visuel | |
| Entrée / Espace activent les boutons | |

## 5. Sans JavaScript

(F12 → Ctrl + Shift + P → taper « Disable JavaScript » → Entrée, puis recharger la page)

| Vérification | OK / Problème |
|---|---|
| Le contenu principal reste lisible | |
| Les liens du menu fonctionnent | |
| Aucun bouton inutile n'est affiché | |

## 6. Écrans (F12 → icône téléphone/tablette)

| Largeur | OK / Problème |
|---|---|
| Mobile 390 px | |
| Tablette 768 px | |
| Ordinateur 1280 px | |
| Pas de barre de défilement horizontale | |

## 7. Problèmes trouvés et corrections

| Problème | Correction | Commit |
|---|---|---|
| | | |
