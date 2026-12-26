# Boutique TS — Mini-boutique en TypeScript

Mini-boutique e-commerce construite en HTML, CSS et TypeScript sans bibliothèque externe (Atelier 1 du cours *Développement front React avec TypeScript*). Elle propose un catalogue de produits, une recherche instantanée, un filtre par catégorie et un panier interactif avec calcul du total et du compteur d'articles.

## Fonctionnalités

- **Catalogue typé** : affichage des produits sous forme de cartes avec nom, prix formaté en francs CFA (`fr-SN`, `XOF`) et gestion des articles épuisés.
- **Recherche et filtrage combinés** : filtrage en temps réel par nom (insensible à la casse et aux espaces) et par catégorie (`toutes`, `vetements`, `chaussures`, `accessoires`, `maison`).
- **Panier réactif et immuable** : ajout d'articles, incrémentation automatique des quantités, suppression via le bouton *Retirer*, mise à jour du compteur et du total.

## Installation et démarrage

```bash
npm install
npm run dev
```

Pour compiler le projet et vérifier les types TypeScript :

```bash
npm run build
```

## Structure du projet

```text
boutique-ts/
├── index.html
├── src/
│   ├── main.ts
│   ├── panier.ts
│   ├── catalogue.ts
│   ├── types.ts
│   ├── outils.ts
│   └── style.css
└── package.json
```

## Partie 2

Nouveautés ajoutées dans cette partie :
- Message « Votre panier est vide. » et bouton « Vider le panier » avec confirmation.
- Respect du stock (garde dans `ajouterAuPanier`, affichage du stock restant, désactivation des boutons quand le stock est atteint).
- Boutons `+` et `-` dans chaque ligne du panier (suppression automatique si la quantité atteint 0).
- Tri du catalogue (`aucun`, `prix-croissant`, `prix-decroissant`, `nom`) combiné avec la recherche et la catégorie (`toSorted` + garde de type `estTri`).
- Résumé de commande : sous-total, remise, livraison (2 000 F CFA, offerte dès 30 000 F CFA après remise, 0 F CFA si panier vide) et total.
- Persistance du panier dans `localStorage` (`boutique-panier`) avec validation stricte à la relecture.

### Code promo de test
- `TERANGA10` (10 % de remise sur le sous-total, accepté en minuscules et avec espaces).