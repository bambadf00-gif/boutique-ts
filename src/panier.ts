import type { Produit, LignePanier } from "./types";
export function ajouterAuPanier(
  panier: LignePanier[],
  produit: Produit,
): LignePanier[] {
  if (produit.stock <= 0) {
    return panier;
  }

  const dejaDansPanier = quantiteDans(panier, produit.id);
  if (dejaDansPanier >= produit.stock) {
    return panier;
  }

  const existe = panier.some((ligne) => ligne.produit.id === produit.id);
  if (existe) {
    return panier.map((ligne) =>
      ligne.produit.id === produit.id
        ? { ...ligne, quantite: ligne.quantite + 1 }
        : ligne,
    );
  }

  return [...panier, { produit, quantite: 1 }];
}

export function retirerDuPanier(
  panier: LignePanier[],
  produitId: number,
): LignePanier[] {
  return panier.filter((p) => p.produit.id !== produitId);
}

export function nombreArticles(panier: LignePanier[]): number {
  return panier.reduce((total, i) => total + i.quantite, 0);
}

export function totalPanier(panier: LignePanier[]): number {
  return panier.reduce((total, p) => total + p.produit.prix * p.quantite, 0);
}

export function quantiteDans(panier: LignePanier[], idProduit: number): number {
  const ligne = panier.find((item) => item.produit.id === idProduit);
  return ligne ? ligne.quantite : 0;
}


export function changerQuantite(
  panier: LignePanier[],
  idProduit: number,
  ecart: number,
): LignePanier[] {
  return panier
    .map((ligne) => {
      if (ligne.produit.id !== idProduit) {
        return ligne;
      }
      const nouvelleQuantite = Math.min(
        ligne.quantite + ecart,
        ligne.produit.stock,
      );
      return { ...ligne, quantite: nouvelleQuantite };
    })
    .filter((ligne) => ligne.quantite > 0);
}