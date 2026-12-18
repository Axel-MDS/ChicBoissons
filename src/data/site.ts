import type { ImageMetadata } from "astro";

export const chemin = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, "") + p;

import nuitsVertesPhoto from "../assets/images/realisations/nuits-vertes-image.webp";
import nuitsVertesCanette from "../assets/images/realisations/nuits-vertes-canettes.jpeg";
import alteaPhoto from "../assets/images/realisations/altea-image.webp";
import alteaCanette from "../assets/images/realisations/altea-canette.webp";
import lumenPhoto from "../assets/images/realisations/lumen-image.webp";
import lumenCanette from "../assets/images/realisations/lumen-canettes.webp";
import runningPhoto from "../assets/images/realisations/running-image.webp";
import runningCanette from "../assets/images/realisations/running-canette.webp";
import neoPhoto from "../assets/images/realisations/neo-image.webp";
import neoCanette from "../assets/images/realisations/neo-canette.webp";
import kombuPhoto from "../assets/images/realisations/kombu-image.webp";
import kombuCanette from "../assets/images/realisations/kombu-canette.webp";

import offrePersonnalisation from "../assets/images/accueil/offre-personnalisation.jpg";
import offreEnergetik from "../assets/images/accueil/offre-energetik.png";
import offreCreation from "../assets/images/accueil/offre-creation.jpg";

import michelinLogo from "../assets/images/clients/michelin-logo.svg";
import michelinCanette from "../assets/images/clients/michelin-canette.jpg";
import hugoBossLogo from "../assets/images/clients/hugo-boss-logo.svg";
import hugoBossCanette from "../assets/images/clients/hugoboss-canette.jpg";
import kiaLogo from "../assets/images/clients/kia-logo.svg";
import kiaCanette from "../assets/images/clients/kia-canette.jpg";
import laPosteLogo from "../assets/images/clients/laposte-logo.png";
import laPosteCanette from "../assets/images/clients/laposte-canette.jpg";
import unicefLogo from "../assets/images/clients/unicef-logo.svg";
import unicefCanette from "../assets/images/clients/unicef-canette.jpg";

export const coordonnees = {
  telephone: "03 28 14 02 69",
  telephoneLien: "tel:+33328140269",
  email: "info@chicboissons.com",
  adresse: "2e Avenue du Port Fluvial, Bât M2B, 59000 Lille",
  delaiReponse: "48 h ouvrées",
};

export const menuPrincipal = [
  { libelle: "Personnalisation", href: chemin("/personnalisation") },
  { libelle: "Energetik", href: chemin("/energetik") },
  { libelle: "Création", href: chemin("/creation-de-boisson") },
  { libelle: "Références", href: chemin("/references") },
  { libelle: "FAQ", href: chemin("/faq") },
  { libelle: "Contact", href: chemin("/contact") },
];

export const lienDevis = chemin("/devis");

export const offres = [
  {
    titre: "Personnalisation",
    href: chemin("/personnalisation"),
    texte: "Vos canettes aux couleurs de votre marque ou de votre événement.",
    photo: offrePersonnalisation,
    altPhoto: "Canettes personnalisées aux couleurs de différentes marques",
    cadrage: "object-cover",
  },
  {
    titre: "Energetik",
    href: chemin("/energetik"),
    texte: "Notre boisson énergisante, en canette, bouteille ou BIB, prête à livrer.",
    photo: offreEnergetik,
    altPhoto: "Canettes Energetik Energy Drink",
    cadrage: "object-contain",
  },
  {
    titre: "Création de boisson",
    href: chemin("/creation-de-boisson"),
    texte: "Une recette unique : goût et couleur selon votre cahier des charges.",
    photo: offreCreation,
    altPhoto: "Canettes sur une ligne de production",
    cadrage: "object-cover",
  },
];

export type Client = { nom: string; logo?: ImageMetadata; canette?: ImageMetadata };

export const clients: Client[] = [
  { nom: "Michelin", logo: michelinLogo, canette: michelinCanette },
  { nom: "Hugo Boss", logo: hugoBossLogo, canette: hugoBossCanette },
  { nom: "Kia", logo: kiaLogo, canette: kiaCanette },
  { nom: "La Poste", logo: laPosteLogo, canette: laPosteCanette },
  { nom: "Unicef", logo: unicefLogo, canette: unicefCanette },
];

export const categoriesRealisations = ["Événements", "Entreprises", "Marques"] as const;
export type CategorieRealisation = (typeof categoriesRealisations)[number];

export type Realisation = {
  client: string;
  description: string;
  categorie: CategorieRealisation;
  photo: ImageMetadata;
  canette: ImageMetadata;
};

export const realisations: Realisation[] = [
  { client: "Festival Les Nuits Vertes", description: "Canettes aux couleurs du festival, 6 000 canettes pour 3 jours de concerts.", categorie: "Événements", photo: nuitsVertesPhoto, canette: nuitsVertesCanette },
  { client: "Groupe Altéa Conseil", description: "Cadeaux de fin d’année pour les salariés, 1 200 canettes personnalisées.", categorie: "Entreprises", photo: alteaPhoto, canette: alteaCanette },
  { client: "Maison Lumen", description: "Création d’une limonade artisanale à la fleur de sureau pour le lancement de la marque.", categorie: "Marques", photo: lumenPhoto, canette: lumenCanette },
  { client: "Lille Running Day", description: "Boisson énergisante aux couleurs de la course, 3 000 canettes pour les coureurs.", categorie: "Événements", photo: runningPhoto, canette: runningCanette },
  { client: "Néo Banque Nord", description: "Canettes pour un salon professionnel, 1 500 canettes en 15 jours.", categorie: "Entreprises", photo: neoPhoto, canette: neoCanette },
  { client: "Kombu & Co", description: "Gamme de 3 sodas bio en canette 25 cl, 8 palettes par trimestre.", categorie: "Marques", photo: kombuPhoto, canette: kombuCanette },
];

export const offresDevis = [
  { cle: "personnalisation", titre: "Personnalisation", detail: "Canettes 25 cl, dès 288", aide: "Canettes de 25 cl. Minimum 288 canettes (12 caisses).", quantiteParDefaut: "288", unite: "canettes" },
  { cle: "energetik", titre: "Energetik", detail: "Livré sous 48 à 72 h", aide: "Minimum 288 canettes (12 caisses).", quantiteParDefaut: "288", unite: "canettes" },
  { cle: "creation", titre: "Création de boisson", detail: "Recette sur mesure", aide: "À partir de 5 000 unités pour une première production.", quantiteParDefaut: "5000", unite: "unités" },
] as const;

export const formatsEnergetik = [
  { cle: "canette-25cl", libelle: "Canette 25 cl", conditionnement: "24 par caisse", minimum: 288, unite: "canettes", aide: "Minimum 288 canettes (12 caisses)." },
  { cle: "bouteille-1l", libelle: "Bouteille 1 L", conditionnement: "Palette", minimum: 4536, unite: "bouteilles", aide: "Minimum 4 536 bouteilles de 1 L." },
  { cle: "bouteille-1-5l", libelle: "Bouteille 1,5 L", conditionnement: "Palette", minimum: 3024, unite: "bouteilles", aide: "Minimum 3 024 bouteilles de 1,5 L." },
  { cle: "bib-10l", libelle: "BIB 10 L (Bag-in-Box)", conditionnement: "Palette", minimum: 96, unite: "BIB", aide: "Minimum 96 BIB de 10 L." },
] as const;

export const boissonsEnergetik = [
  { cle: "energy-drink", libelle: "Energy Drink", tousFormats: true },
  { cle: "cola", libelle: "Cola", tousFormats: false },
  { cle: "soda-citron", libelle: "Soda Citron", tousFormats: false },
  { cle: "soda-mangue", libelle: "Soda Mangue", tousFormats: false },
  { cle: "soda-bonbon", libelle: "Soda Bonbon", tousFormats: false },
] as const;
