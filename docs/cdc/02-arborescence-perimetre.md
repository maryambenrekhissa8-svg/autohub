# 2. Arborescence et périmètre fonctionnel

## 2.1 Arborescence des pages
```
Accueil (index.html)
├── Catalogue (catalogue.html)
│   └── Détail d'un véhicule (vehicule.html?id=…)
│         └── Contact pré-rempli « Demander un essai »
├── Comparateur (comparateur.html)
├── Favoris (favoris.html)
└── Contact (contact.html)
```
Les 6 pages partagent le même en-tête (logo, navigation, bouton de thème) et le même pied de page.

| Page | Rôle | Contenu principal |
|---|---|---|
| Accueil | Page d'entrée | Bannière avec recherche rapide, catégories de voitures, 3 modèles à la une, avantages du site, lien vers le comparateur |
| Catalogue | *Page liste (14 cartes)* | Filtres, tri, nombre de résultats, grille de cartes véhicules |
| Détail | *Page détail* | Photo, prix, description, caractéristiques techniques, points forts, véhicules similaires |
| Comparateur | Comparaison | Choix de 3 véhicules, tableau comparatif |
| Favoris | Liste personnelle | Voitures enregistrées, affichage en grille ou en liste |
| Contact | *Page formulaire* | Formulaire de contact validé, coordonnées |

## 2.2 Fonctionnalités retenues

| Fonctionnalité | Page(s) | Sans JavaScript | Avec JavaScript |
|---|---|---|---|
| Navigation commune | Toutes | Liens toujours visibles | Menu mobile qui s'ouvre et se ferme (touche Échap) |
| Mode clair / sombre | Toutes | Suit le réglage de l'appareil | Bouton pour changer, choix mémorisé |
| Recherche rapide | Accueil | Envoie vers le catalogue | — |
| Filtres et tri | Catalogue | Les 14 voitures restent affichées | Filtrage instantané par texte, catégorie, énergie et budget ; tri ; nombre de résultats annoncé |
| Fiche détaillée | Détail | Fiche d'un modèle vedette | Fiche du modèle choisi et véhicules similaires |
| Favoris | Cartes, détail, favoris | — | Ajouter ou retirer un favori, compteur dans le menu |
| Comparateur | Cartes, détail, comparateur | — | Jusqu'à 3 voitures, tableau avec la meilleure valeur indiquée |
| Formulaire de contact | Contact | Vérification par le navigateur | Messages d'erreur clairs en français, confirmation d'envoi |
| Notifications | Toutes | — | Message visuel et vocal (lecteur d'écran) après chaque action |

## 2.3 Hors périmètre

- Création de compte et connexion
- Paiement ou réservation en ligne
- Envoi réel d'e-mails (pas de backend)
- Mise à jour automatique des prix (ils sont relevés à une date donnée)
