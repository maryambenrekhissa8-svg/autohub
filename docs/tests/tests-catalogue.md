# Rapport de tests – Catalogue (catalogue.html)

Testé par : Eya Medhioub – date : 04/12/2026
Navigateur : Microsoft Edge (Lighthouse, catégorie Accessibilité, moteur axe-core)

## 1. Accessibilité automatique (Lighthouse / axe-core, WCAG 2.2 AA)

| Page | Mode clair | Mode sombre | Mobile (390 px) |
|---|---|---|---|
| catalogue.html | 100/100 | 100/100 | 100/100 |

Capture : docs/captures/tests/axe-catalogue.png

## 2. Validateur W3C HTML (validator.w3.org)

| Page | Erreurs | Avertissements |
|---|---|---|
| catalogue.html | 0 | 19 (role="list", voulus) |

Remarque : l'avertissement « The list role is unnecessary for element ul » est volontaire. Le CSS enlève les puces des listes (list-style: none), et Safari (VoiceOver) ne les annonce alors plus comme des listes. role="list"