# Rapport d'intégration de l'IA – AutoHub

Équipe : Mariem Ben Rekhissa, Eya Medhioub, Farah Dhib, Malek Fourati
Module : Intégration Web – IIT Sfax

---

## 1. Transparence : outil utilisé et tâches confiées

**Outil :** Claude (Anthropic), utilisé dans claude.ai pendant tout le projet.

Nous l'avons utilisé comme un **assistant de développement**. Il a produit la majeure partie du code et des documents. Notre rôle a été de **choisir, piloter, intégrer, tester et corriger**.

| Tâche | Part de l'IA | Part de l'équipe |
|---|---|---|
| Sujet et fonctionnalités | Propositions | Choix du sujet AutoHub, des pages et des fonctionnalités |
| Planification | Découpage en 10 étapes | Validation de chaque étape, répartition des rôles |
| HTML, CSS, JavaScript | Rédaction du code | Intégration dans le projet, tests, signalement des bugs |
| Images | Détourage, format commun, AVIF/WebP | Fourniture des photos, choix du rendu final |
| Données | Mise en forme du JSON | Exigence de données réelles en dinars, vérification des prix |
| Git | Commandes exactes par membre | Branches, commits, pull requests et relectures depuis nos comptes |
| Tests | Modèles de rapports | Tests réels dans le navigateur et captures |

## 2. Ingénierie des prompts

### Prompts significatifs

| Prompt (résumé) | Résultat | Itération |
|---|---|---|
| « Aide-moi à trouver un sujet créatif pour un site en HTML/CSS/JS natif » | Plusieurs idées | Première idée (dictionnaire de derja) rejetée, sujet AutoHub retenu |
| « Donne-moi les étapes, avec les commandes Git exactes pour chaque personne » | Plan en 10 étapes et commandes par membre | Précisé ensuite : « qui fait quoi », avec le relecteur de chaque pull request |
| « Je veux des données réelles avec les prix en dinars tunisiens » | Fichier JSON de 14 voitures avec la source et la date du relevé | Les prix en euros ont été refusés |
| « Je vais te donner les images, tu les modifies pour qu'elles aient le même style » | Photos détourées, même cadrage, formats AVIF et WebP | Plusieurs essais avant d'obtenir un rendu homogène |
| « Fais les codes toi-même, un fichier par personne » | Un zip par membre, testé avant l'envoi | Consignes d'extraction ajoutées après des fichiers mal rangés |
| « On a eu ça, on fait quoi ? » + capture d'écran du terminal | Diagnostic et commandes de correction | Méthode utilisée pour tous les problèmes Git |
| « Comment connaître les vrais chiffres ? » | L'IA a relancé le validateur et donné les vrais résultats | Les nombres donnés « en exemple » ont été remplacés |

### Ce que nous avons appris sur la façon de demander
- **Donner le contexte** (projet, contraintes, qui fait quoi) donne des réponses directement utilisables.
- **Découper en petites étapes** est plus efficace qu'une seule grande demande.
- **Envoyer une capture d'écran** de l'erreur est plus rapide et plus précis que de la décrire.
- **Demander des faits vérifiés**, et non des exemples : l'IA peut inventer un nombre ou un bouton si on ne le précise pas.

## 3. Validation du code

**Compris :** chaque membre a relu les fichiers de sa partie avant de les intégrer, et posé des questions quand une commande ou un code n'était pas clair.

**Testé :**
- chaque page dans le navigateur avec Live Server, à chaque étape ;
- accessibilité avec axe DevTools et Lighthouse : 0 problème / score 100 ;
- validateurs W3C HTML (0 erreur) et CSS (3 erreurs connues de la container query) ;
- clavier, sans JavaScript, et écrans de 360 à 1920 px.

**Corrigé :** débordement horizontal sur mobile, images déformées, fenêtre de confirmation mal placée, en-tête mal aligné sur ordinateur, `<section>` sans titre, règle CSS refusée par le validateur. Ces bugs ont été trouvés par nos tests, puis corrigés avec l'IA.

**Rejeté ou modifié :**
- le premier sujet proposé ;
- les images de styles différents, qui ont été harmonisées ;
- les prix en euros, remplacés par des prix en dinars ;
- un bouton « Retirer » que l'IA nous demandait d'utiliser, alors qu'il n'existait pas ;
- des nombres d'avertissements donnés « en exemple », remplacés par les vrais résultats.

## 4. Regard critique

L'IA nous a permis de livrer en 15 jours un site complet, accessible et testé, ce que nous n'aurions pas pu faire seuls dans ce délai. Mais **elle ne voit pas l'écran** : plusieurs bugs n'ont été visibles qu'en testant. Elle peut aussi **se tromper avec assurance**. Nous retenons qu'il faut toujours vérifier, comprendre le code avant de le garder, et utiliser Git pour pouvoir relire et revenir en arrière.

## 5. Avis personnel de chaque membre

**Mariem Ben Rekhissa :** L'IA m'a fait gagner beaucoup de temps sur le code et sur les commandes Git. Mais c'est en vérifiant moi-même les captures et les rapports que j'ai trouvé des erreurs (dossier « testes », images en .png.png, rapports incomplets). J'ai appris qu'il faut toujours relire et tester ce que l'IA propose.

**Eya Medhioub :** L'IA m'a aidée à comprendre les filtres du catalogue et à faire les tests avec Lighthouse quand axe n'était pas installé. J'ai eu des difficultés avec Git (un commit fait sur develop au lieu de ma branche), mais j'ai appris à les corriger. Je retiens qu'il faut toujours vérifier sur quelle branche on travaille.

**Farah Dhib :** L'IA m'a aidée à écrire le JavaScript de la fiche et du comparateur, et à valider mes pages avec le W3C. Quand elle m'a donné des nombres « en exemple », j'ai dû demander les vrais résultats. J'ai appris que l'IA peut se tromper et que les tests dans le navigateur sont indispensables.

**Malek Fourati :** L'IA m'a aidée à structurer le fichier JSON des voitures et à écrire le JavaScript des favoris et du comparateur mémorisé. Pendant les tests des pages Favoris et Contact, j'ai dû refaire certaines captures et utiliser Lighthouse sur Edge, car axe n'était pas installé. J'ai appris qu'il faut vérifier chaque fonctionnalité dans le navigateur, et toujours contrôler les fichiers avec git status avant un commit.
