# Rapport sur l'utilisation de l'IA – AutoHub

Équipe : Mariem Ben Rekhissa, Eya Medhioub, Farah Dhib (Malek Fourati : étapes 1 à 9)
Outil utilisé : **Claude** (Anthropic), sur claude.ai

---

## 1. Pourquoi ce rapport

Une grande partie du projet a été produite avec l'aide d'une IA. Ce rapport explique honnêtement **ce que l'IA a fait**, **ce que l'équipe a fait**, et **comment nous avons vérifié** le résultat.

## 2. Comment nous avons travaillé avec l'IA

1. Au début, nous voulions écrire le code nous-mêmes, avec l'IA comme guide : plan en 10 étapes, explications, commandes Git exactes pour chaque membre.
2. À partir de l'étape 3, pour tenir le délai de 15 jours, nous avons demandé à l'IA de **produire le code**. Pour chaque étape, elle préparait un fichier zip par membre, avec les fichiers de sa tâche et la liste de ses commandes Git.
3. Chaque membre intégrait ensuite ses fichiers dans le projet, testait dans le navigateur, faisait le commit depuis **son propre compte GitHub** et ouvrait une pull request. Un autre membre la relisait avant la fusion.
4. Quand quelque chose ne marchait pas, nous envoyions une capture d'écran du terminal ou du navigateur à l'IA, qui proposait une correction.

## 3. Ce qui a été produit par l'IA

| Partie | Rôle de l'IA |
|---|---|
| Plan du projet | Découpage en 10 étapes et répartition des tâches |
| HTML des 6 pages | Écrit par l'IA (à l'aide d'un générateur en Python, pour garder les pages cohérentes) |
| CSS | Design system (tokens, mode sombre), composants, styles des pages |
| JavaScript | Tous les modules : filtres, fiche, comparateur, favoris, formulaire, thème, menu |
| Données | Mise en forme du fichier `vehicules.json` à partir des prix et des fiches relevés |
| Images | Détourage des photos, mise au même format, conversion en AVIF et WebP |
| Tests | Modèles de rapports de tests, pré-tests automatiques (axe, validateur W3C) avant de nous envoyer les fichiers |
| Git | Commandes exactes, aide à la résolution des problèmes (fusion, conflits, mauvaise branche) |
| Documentation | Brouillons du README, de ce rapport et du rapport de présentation |

## 4. Ce qui a été fait par l'équipe

- Le **choix du sujet** et des fonctionnalités, et la validation de chaque étape.
- Les **photos** des voitures, fournies à l'IA pour le traitement.
- L'exigence de **données réelles** et de **prix en dinars**.
- **Toute l'intégration dans Git :** branches, commits, pull requests, relectures et fusions, chacun depuis son compte.
- **Les tests manuels de l'étape 9 :** axe DevTools ou Lighthouse, validateur W3C, clavier, sans JavaScript, tailles d'écran, avec les captures.
- La **détection des problèmes :** c'est en testant que nous avons trouvé les bugs signalés à l'IA (page qui déborde sur mobile, images déformées, fenêtre mal placée, script qui ne marchait pas…).
- La **relecture** des rapports et leur correction.

## 5. Comment nous avons vérifié le travail de l'IA

| Vérification | Outil |
|---|---|
| Le site fonctionne | Test de chaque page avec Live Server, sur l'ordinateur de chaque membre, à chaque étape |
| Accessibilité | axe DevTools et Lighthouse : 0 problème / 100 sur les 6 pages |
| HTML valide | Validateur W3C (validator.w3.org) : 0 erreur |
| CSS valide | Validateur W3C CSS : seulement les 3 erreurs connues de la container query |
| Clavier et sans JavaScript | Tests manuels, notés dans `docs/tests/` |
| Prix | Comparaison avec automobile.tn (relevé du 02/12/2026) |

## 6. Erreurs de l'IA que nous avons repérées

L'IA s'est trompée plusieurs fois. Ces exemples montrent pourquoi il faut toujours vérifier :

- **Un bouton qui n'existait pas :** pour la capture de la fenêtre de confirmation, l'IA nous a dit de cliquer sur un bouton « Retirer » dans la page Favoris. Ce bouton n'existe pas : la fenêtre s'ouvre avec le ❤️ de la carte. Après vérification dans le code, l'IA a corrigé.
- **Des nombres donnés « en exemple » :** l'IA a d'abord proposé des nombres d'avertissements W3C qui n'étaient que des exemples (9 et 2). Nous avons demandé les vrais, et elle a relancé le validateur : 8 et 4.
- **Un outil obsolète :** pendant ses pré-tests, l'IA a d'abord utilisé une vieille version du validateur HTML, qui signalait de fausses erreurs. Elle a dû passer à la version récente.
- **Des fichiers mal rangés :** plusieurs zips se sont extraits dans un sous-dossier en trop. Les consignes d'extraction n'étaient pas assez claires au départ.
- **Des bugs d'affichage :** débordement horizontal sur mobile, images étirées, fenêtre `<dialog>` collée en haut à gauche, en-tête mal aligné sur ordinateur. Le code « fonctionnait » mais était faux à l'écran, et c'est nous qui l'avons vu.

## 7. Ce que nous retenons

- L'IA va très vite pour produire du code, mais **elle ne voit pas l'écran** : seuls nos tests dans le navigateur ont révélé certains bugs.
- Il faut lui demander **des faits vérifiés** (vrais résultats, vrais noms de boutons) et non des exemples.
- Comprendre le code reste indispensable : pour l'oral, chaque membre doit savoir expliquer les fichiers de sa partie.
- Git nous a protégés : chaque changement passait par une pull request relue, ce qui permettait de repérer et de corriger les erreurs avant qu'elles arrivent dans `develop`.

## 8. Avis personnel de chaque membre

*(À compléter par chaque membre, 2 ou 3 phrases : ce que l'IA vous a apporté, ce qui vous a posé problème, ce que vous avez appris.)*

**Mariem Ben Rekhissa :**

**Eya Medhioub :**

**Farah Dhib :**
*Malek Fourati :* L'IA m'a aidée à structurer le fichier JSON des voitures et à écrire le JavaScript des favoris et du comparateur mémorisé. Pendant les tests des pages Favoris et Contact, j'ai dû refaire certaines captures et utiliser Lighthouse sur Edge, car axe n'était pas installé. J'ai appris qu'il faut vérifier chaque fonctionnalité dans le navigateur, et toujours contrôler les fichiers avec git status avant un commit.
