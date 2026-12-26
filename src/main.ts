import "./style.css";
import { catalogue } from "./catalogue.ts";
import type { LignePanier, Produit, Tri } from "./types.ts";
import { estTri, formatPrix, trierProduits } from "./outils.ts";
import {
  ajouterAuPanier,
  nombreArticles,
  totalPanier,
  retirerDuPanier,
  quantiteDans,
  changerQuantite,
  resumeCommande,
  codeValide,
  CODE_PROMO,
} from "./panier.ts";
console.log(catalogue);

// recuperation securisee des elements du dom :
// leve une erreur explicite si un selecteur est absnet de index.html.
function trouver<T extends HTMLElement>(selecteur: string): T {
  const element = document.querySelector<T>(selecteur);
  if (!element) {
    throw new Error(`Élément ${selecteur} introuvable : vérifiez index.html`);
  }
  return element;
}

const zoneCatalogue = trouver<HTMLDivElement>("#catalogue");
const listePanier = trouver<HTMLUListElement>("#lignes-panier");
const zoneTotal = trouver<HTMLElement>("#total");
const compteur = trouver<HTMLSpanElement>("#compteur");
const champRecherche = trouver<HTMLInputElement>("#recherche");
const filtreCategorie = trouver<HTMLSelectElement>("#filtre-categorie");
const panierVide = trouver<HTMLParagraphElement>("#panier-vide");
const btnVider = trouver<HTMLButtonElement>("#vider-panier");
const selectTri = trouver<HTMLSelectElement>("#tri");

const formPromo = trouver<HTMLFormElement>("#form-promo");
const champPromo = trouver<HTMLInputElement>("#code-promo");
const messagePromo = trouver<HTMLParagraphElement>("#message-promo");
const zoneSousTotal = trouver<HTMLElement>("#sous-total");
const zoneRemise = trouver<HTMLElement>("#remise");
const zoneLivraison = trouver<HTMLElement>("#livraison");

let codePromoActif = "";

console.log(
  zoneCatalogue,
  listePanier,
  zoneTotal,
  compteur,
  champRecherche,
  filtreCategorie,
);

let triActuel: Tri = "aucun";

// affichage du catalogue :
// contruction des cartes produits, filtrage (categorie + recherche)
// et mise a jour de la grille dans le dom.
function creerCarte(produit: Produit): HTMLElement {
  const carte = document.createElement("article");
  carte.className = "carte";

  const titre = document.createElement("h3");
  titre.textContent = produit.nom;

  const para = document.createElement("p");
  para.className = "prix";
  para.textContent = formatPrix(produit.prix);

  const enPanier = quantiteDans(panier, produit.id);
  const reste = produit.stock - enPanier;

  const stockPara = document.createElement("p");
  stockPara.className = "stock";

  const btn = document.createElement("button");
  btn.type = "button";

  if (produit.stock <= 0) {
    stockPara.textContent = "Rupture de stock";
    btn.textContent = "Épuisé";
    btn.disabled = true;
  } else if (reste <= 0) {
    stockPara.textContent = "Tout le stock est dans votre panier";
    btn.textContent = "Stock atteint";
    btn.disabled = true;
  } else {
    stockPara.textContent =
      reste <= 3 ? `Plus que ${reste} disponible(s)` : `En stock : ${reste}`;
    btn.textContent = "Ajouter au panier";

    btn.addEventListener("click", () => {
      panier = ajouterAuPanier(panier, produit);
      afficherPanier();
      afficherCatalogue();
    });
  }

  carte.append(titre, para, stockPara, btn);
  return carte;
}

function produitsAffiches(): Produit[] {
  const categorieChoisie = filtreCategorie.value;
  const recherche = champRecherche.value.trim().toLowerCase();

  const filtres = catalogue.filter((produit) => {
    const okCategorie =
      categorieChoisie === "toutes" || produit.categorie === categorieChoisie;
    const okRecherche = produit.nom.toLowerCase().includes(recherche);
    return okCategorie && okRecherche;
  });

  return trierProduits(filtres, triActuel);
}

function afficherCatalogue(): void {
  const produits = produitsAffiches();

  if (produits.length === 0) {
    const message = document.createElement("p");
    message.className = "vide";
    message.textContent = "Aucun produit ne correspond à votre recherche.";
    zoneCatalogue.replaceChildren(message);
    return;
  }

  zoneCatalogue.replaceChildren(...produits.map(creerCarte));
}

// etat et affichage du panier :
// conserve le tableau courrant et synchronise la liste, le total et le compteur.
let panier: LignePanier[] = [];

function creerLignePanier(ligne: LignePanier): HTMLLIElement {
  const lie = document.createElement("li");
  const sousTotal = formatPrix(ligne.produit.prix * ligne.quantite);

  const btnMoins = document.createElement("button");
  btnMoins.type = "button";
  btnMoins.textContent = "-";
  btnMoins.addEventListener("click", () => {
    panier = changerQuantite(panier, ligne.produit.id, -1);
    afficherPanier();
    afficherCatalogue();
  });

  const qte = document.createElement("span");
  qte.textContent = ` ${ligne.quantite} `;

  const btnPlus = document.createElement("button");
  btnPlus.type = "button";
  btnPlus.textContent = "+";
  btnPlus.disabled = ligne.quantite >= ligne.produit.stock;
  btnPlus.addEventListener("click", () => {
    panier = changerQuantite(panier, ligne.produit.id, 1);
    afficherPanier();
    afficherCatalogue();
  });

  const texte = document.createElement("span");
  texte.textContent = ` ${ligne.produit.nom} : ${sousTotal} `;

  const btnRetirer = document.createElement("button");
  btnRetirer.type = "button";
  btnRetirer.textContent = "Retirer";
  btnRetirer.addEventListener("click", () => {
    panier = retirerDuPanier(panier, ligne.produit.id);
    afficherPanier();
    afficherCatalogue();
  });

  lie.append(btnMoins, qte, btnPlus, texte, btnRetirer);
  return lie;
}

function afficherPanier(): void {
  listePanier.replaceChildren(...panier.map(creerLignePanier));

  const resume = resumeCommande(panier, codePromoActif);
  zoneSousTotal.textContent = formatPrix(resume.sousTotal);
  zoneRemise.textContent = formatPrix(resume.remise);
  zoneLivraison.textContent =
    resume.livraison === 0 ? "Offerte" : formatPrix(resume.livraison);
  zoneTotal.textContent = formatPrix(resume.total);

  compteur.textContent = String(nombreArticles(panier));

  const estVide = panier.length === 0;
  panierVide.hidden = !estVide;
  btnVider.disabled = estVide;
}

// evenements et demarrage :
// reagis aux filtres/recherche/tri puis affiche l'etat initial de la page.
champRecherche.addEventListener("input", () => {
  afficherCatalogue();
});

filtreCategorie.addEventListener("change", () => {
  afficherCatalogue();
});

selectTri.addEventListener("change", () => {
  const valeur = selectTri.value;
  if (estTri(valeur)) {
    triActuel = valeur;
    afficherCatalogue();
  }
});

btnVider.addEventListener("click", () => {
  if (confirm("Voulez-vous vraiment vider le panier ?")) {
    panier = [];
    afficherPanier();
    afficherCatalogue();
  }
});

formPromo.addEventListener("submit", (event) => {
  event.preventDefault();
  const saisie = champPromo.value;

  if (codeValide(saisie)) {
    codePromoActif = saisie;
    messagePromo.textContent = `Code ${CODE_PROMO} appliqué : 10 % de remise.`;
  } else {
    codePromoActif = "";
    messagePromo.textContent = "Code inconnu.";
  }

  afficherPanier();
});

afficherCatalogue();
afficherPanier();
