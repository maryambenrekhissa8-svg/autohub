# Rapport de tests – Favoris (favoris.html) et contact (contact.html)

Testé par : Malek Fourati – date : 04/12/2026
Navigateur : Microsoft Edge (Lighthouse, catégorie Accessibilité, moteur axe-core)

## 1. Accessibilité automatique (Lighthouse / axe-core, WCAG 2.2 AA)

| Page | Mode clair | Mode sombre | Mobile (390 px) |
|---|---|---|---|
| favoris.html | 100/100 | 100/100 | 100/100 |
| contact.html | 100/100 | 100/100 | 100/100 |

Captures : docs/captures/tests/axe-favoris.png et docs/captures/tests/axe-contact.png

## 2. Validateur W3C HTML (validator.w3.org)

| Page | Erreurs | Avertissements |
|---|---|---|
| favoris.html | 0 | 5 (role="list", voulus) |
| contact.html | 0 | 5 (role="list", voulus) |

Remarque : l'avertissement « The list role is unnecessary for element ul » est volontaire. Le CSS enlève les puces des listes (list-style: none), et Safari (VoiceOver) ne les annonce alors plus comme des listes. role="list" corrige ce comportement.

## 3. Validateur W3C CSS (jigsaw.w3.org/css-validator)

Résultat : testé par Houssem (même CSS pour tout le site).

Erreurs attendues : container-type, container-name et @container dans car-card.css (container query). C'est du CSS standard (CSS Containment Module Level 3), reconnu par tous les navigateurs actuels, mais le validateur ne le connaît pas encore.

## 4. Clavier (sans souris)

| Vérification | OK / Problème |
|---|---|
| Tab : le lien « Aller au contenu » apparaît en premier | OK |
| Tous les liens et boutons sont atteignables avec Tab | OK |
| Le contour orange (focus) est toujours visible | OK |
| L'ordre de tabulation suit l'ordre visuel | OK |
| Entrée / Espace activent les boutons | OK |
| Formulaire envoyé vide : le focus va sur le premier champ en erreur | OK |
| Fenêtre de confirmation (favoris) : Échap la ferme | OK |

## 5. Sans JavaScript

(Outils → Ctrl + Shift + P → « Désactiver JavaScript », puis recharger la page)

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
| Le validateur W3C CSS signale width: min(100% - 2 * var(--space-4), ...) dans .container | Remplacé par width: 100%; max-width: var(--container-max); padding-inline: var(--space-4); dans css/layout.css (même rendu) | test(favoris-contact) |
| axe DevTools n'était pas installé sur Edge | Test fait avec Lighthouse (intégré à Edge, même moteur axe-core) | – |