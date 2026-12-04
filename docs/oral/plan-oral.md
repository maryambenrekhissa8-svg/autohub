# Préparation de l'oral – AutoHub

Durée conseillée : **12 minutes de présentation + démonstration**, puis les questions.
Matériel : un ordinateur avec le projet à jour (`develop` ou `main`), Live Server lancé, et les pages déjà ouvertes dans des onglets. Mettre quelques voitures en favoris et dans le comparateur **avant** l'oral.

---

## 1. Qui présente quoi

| Temps | Qui | Partie | Ce qu'on montre |
|---|---|---|---|
| 0:00 – 2:00 | *Mariem* | Introduction : le sujet, le public, les contraintes (HTML/CSS/JS natifs, 15 jours), l'équipe | Page d'accueil |
| 2:00 – 4:00 | *Mariem* | Organisation : les 10 étapes, main / develop, branches, pull requests, relecture croisée | GitHub : liste des pull requests fermées, graphe des branches (Insights → Network) |
| 4:00 – 6:30 | *Eya* | Design system et CSS : tokens, mode sombre, @layer, BEM, mobile d'abord, container query | Bouton ☀/🌙, réduire la fenêtre, docs/design-system.html

## 2. Questions probables et réponses courtes

**Pourquoi aucun framework ?**
C'est la consigne du module. Et ça nous oblige à comprendre ce qu'un framework fait à notre place : modules, gestion de l'état, rendu.

**Comment marche le mode sombre ?**
Toutes les couleurs passent par des variables CSS. En mode sombre, on change seulement les variables de rôle (`--color-bg`, `--color-text`…) dans `[data-theme="dark"]`. Le petit script `theme-init.js` est chargé avant le CSS pour éviter un flash blanc.

**À quoi sert `@layer` ?**
À fixer l'ordre de priorité des fichiers CSS (reset, puis tokens, base, layout, composants, utilitaires). Une règle d'une couche plus haute gagne, même avec un sélecteur plus simple.

**Qu'est-ce qu'une container query ?**
La carte voiture change de mise en page selon la largeur de **son conteneur**, pas de l'écran. La même carte marche dans le catalogue, les favoris et les véhicules similaires.

**Pourquoi le validateur CSS affiche 3 erreurs ?**
Ce sont `container-type`, `container-name` et `@container`. C'est du CSS standard, compris par tous les navigateurs actuels, mais le validateur W3C ne le connaît pas encore.

**Pourquoi des avertissements `role="list"` ?**
On enlève les puces avec `list-style: none`, et Safari (VoiceOver) n'annonce alors plus la liste comme une liste. `role="list"` corrige ce problème.

**Où sont enregistrés les favoris ?**
Dans le `localStorage` du navigateur, sur l'appareil. Pas de compte ni de serveur.

**Comment la fiche sait quelle voiture afficher ?**
Une seule page, `vehicule.html`. Le script lit `?id=kia-sportage` dans l'adresse avec `URLSearchParams`, cherche la voiture dans le JSON et remplit la page.

**Comment le comparateur trouve la meilleure valeur ?**
Pour chaque ligne, il cherche le minimum (prix, consommation, 0-100 km/h) ou le maximum (puissance, coffre…), puis ajoute le badge « Meilleur ».

**Pourquoi AVIF et WebP ?**
Ces formats sont beaucoup plus légers que le PNG : environ 670 Ko pour les 14 AVIF, contre 5,8 Mo de PNG. `<picture>` laisse le navigateur choisir le meilleur format qu'il comprend, et `srcset` la bonne taille.

**Que se passe-t-il sans JavaScript ?**
Le contenu reste lisible et les liens marchent. Les boutons Favori et Comparer sont cachés (`hidden`) et ne s'affichent que si le script démarre.

**Avez-vous utilisé l'IA ?**
Oui, Claude. Le rapport `docs/rapport-ia.md` explique ce qu'elle a produit, ce que nous avons fait, et ses erreurs que nous avons trouvées en testant. Chaque membre a intégré, testé et commité son travail depuis son compte.

**Où sont les prix et d'où viennent-ils ?**
Dans `data/vehicules.json`, en dinars, relevés le 02/12/2026 sur automobile.tn. Les modèles non vendus en Tunisie n'ont pas de prix.

**Qui a fait quoi ?**
Voir l'historique Git : chaque commit et chaque pull request porte le nom de son auteur.

## 3. Avant l'oral

- [ ] `git switch main` puis `git pull` sur l'ordinateur de démonstration.
- [ ] Live Server lancé, les 6 pages ouvertes dans des onglets.
- [ ] 2 voitures en favoris, 3 dans le comparateur.
- [ ] Le JavaScript bien activé dans les outils du navigateur.
- [ ] Les extensions qui ajoutent des messages dans la console désactivées.
- [ ] Un essai complet chronométré, à trois, au moins une fois.
