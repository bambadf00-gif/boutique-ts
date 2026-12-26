import type { LignePanier, Produit, Tri } from "./types";

const format = new Intl.NumberFormat("fr-SN", {
  style: "currency",
  currency: "XOF",
});

export function formatPrix(prix: number): string {
  return format.format(prix);
}

export function estTri(valeur: string): valeur is Tri {
  return (
    valeur === "aucun" ||
    valeur === "prix-croissant" ||
    valeur === "prix-decroissant" ||
    valeur === "nom"
  );
}

export function trierProduits(produits: Produit[], tri: Tri): Produit[] {
  switch (tri) {
    case "aucun":
      return [...produits];
    case "prix-croissant":
      return produits.toSorted((a, b) => a.prix - b.prix);
    case "prix-decroissant":
      return produits.toSorted((a, b) => b.prix - a.prix);
    case "nom":
      return produits.toSorted((a, b) =>
        a.nom.localeCompare(b.nom, "fr", { sensitivity: "base" }),
      );
  }
}



export const CLE_PANIER = "boutique-panier";

export function panierVersTexte(panier: LignePanier[]): string {
  const lignesSimples = panier.map((ligne) => ({
    id: ligne.produit.id,
    quantite: ligne.quantite,
  }));

  return JSON.stringify(lignesSimples);
}

export function texteVersPanier(
  texte: string | null,
  catalogue: Produit[],
): LignePanier[] {
  if (!texte) {
    return [];
  }

  let donnees: unknown;
  try {
    donnees = JSON.parse(texte);
  } catch {
    return [];
  }

  if (!Array.isArray(donnees)) {
    return [];
  }

  const panier: LignePanier[] = [];

  for (const item of donnees) {
    if (typeof item !== "object" || item === null) {
      continue;
    }

    const objet = item as Record<string, unknown>;
    const id = objet.id;
    const quantite = objet.quantite;

    if (typeof id !== "number" || typeof quantite !== "number") {
      continue;
    }

    if (quantite <= 0) {
      continue;
    }

    const produit = catalogue.find((p) => p.id === id);
    if (!produit || produit.stock <= 0) {
      continue;
    }

    const quantiteFinale = Math.min(Math.floor(quantite), produit.stock);
    panier.push({ produit, quantite: quantiteFinale });
  }

  return panier;
}