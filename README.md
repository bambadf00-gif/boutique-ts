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
