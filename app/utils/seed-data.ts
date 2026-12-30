import { ContactTypeEnum } from "@/enum/contact-type.enum";
import { ContactTypeCreationAttributes } from "@/interfaces/contact-type.interface";
import { PackageTypeCreationAttributes } from "@/interfaces/package-type.interface";
import { ProductAttributeCreationAttributes } from "@/interfaces/product-attribute.interface";
import { ProductCategoryCreationAttributes } from "@/interfaces/product-category.interface";
import { ShipmentTypeCreationAttributes } from "@/interfaces/shipment-type.interface";

export const contactTypeSeedData: ContactTypeCreationAttributes[] = [
  {
    name: "Téléphone",
    type: ContactTypeEnum.PHONE,
  },
  {
    name: "Email",
    type: ContactTypeEnum.EMAIL,
  },
  {
    name: "Facebook",
    type: ContactTypeEnum.URL,
  },
  {
    name: "WhatsApp",
    type: ContactTypeEnum.PHONE,
  },
  {
    name: "Telegram",
    type: ContactTypeEnum.URL,
  },
  {
    name: "Site web",
    type: ContactTypeEnum.URL,
  },
];

export const packageTypeSeedData: PackageTypeCreationAttributes[] = [
  {
    name: "Normal",
  },
  {
    name: "Liquide",
  },
  {
    name: "Poudre",
  },
  {
    name: "Batterie",
  },
  {
    name: "Sensible",
  },
];

export const shipmentTypeSeedData: ShipmentTypeCreationAttributes[] = [
  {
    name: "Maritime",
  },
  {
    name: "Aérien",
  },
];

export const productCategorySeedData: ProductCategoryCreationAttributes[] = [
  {
    name: "Électronique",
    description: "Appareils et équipements électroniques.",
  },
  {
    name: "Accessoires électroniques",
    description: "Accessoires pour appareils électroniques.",
  },
  {
    name: "Informatique",
    description: "Ordinateurs, composants et périphériques informatiques.",
  },
  {
    name: "Téléphonie",
    description: "Téléphones et accessoires mobiles.",
  },
  {
    name: "Maison et décoration",
    description: "Articles de décoration et d'aménagement intérieur.",
  },
  {
    name: "Cuisine et ustensiles",
    description: "Ustensiles et accessoires de cuisine.",
  },
  {
    name: "Électroménager",
    description: "Petits et gros appareils électroménagers.",
  },
  {
    name: "Vêtements",
    description: "Vêtements pour hommes, femmes et enfants.",
  },
  {
    name: "Chaussures",
    description: "Chaussures, sandales et accessoires.",
  },
  {
    name: "Sacs et bagagerie",
    description: "Sacs, valises et accessoires de voyage.",
  },
  {
    name: "Beauté et soins",
    description: "Produits de beauté et accessoires de soins.",
  },
  {
    name: "Bijoux et accessoires",
    description: "Bijoux, montres et accessoires de mode.",
  },
  {
    name: "Jouets et jeux",
    description: "Jouets, jeux et articles pour enfants.",
  },
  {
    name: "Bébé et puériculture",
    description: "Articles destinés aux bébés et jeunes enfants.",
  },
  {
    name: "Sport et fitness",
    description: "Équipements et accessoires sportifs.",
  },
  {
    name: "Automobile et moto",
    description: "Accessoires et équipements pour véhicules.",
  },
  {
    name: "Bricolage et outillage",
    description: "Outils et équipements de bricolage.",
  },
  {
    name: "Jardin et extérieur",
    description: "Articles de jardinage et d'aménagement extérieur.",
  },
  {
    name: "Papeterie et fournitures",
    description: "Fournitures scolaires et de bureau.",
  },
  {
    name: "Bureau et organisation",
    description: "Mobilier et accessoires d'organisation de bureau.",
  },
  {
    name: "Animaux",
    description: "Accessoires et articles pour animaux domestiques.",
  },
  {
    name: "Loisirs et divertissement",
    description: "Articles de loisirs et de divertissement.",
  },
  {
    name: "Emballage et conditionnement",
    description: "Sacs, cartons et fournitures d'emballage.",
  },
  {
    name: "Autres",
    description: "Produits ne correspondant à aucune autre catégorie.",
  },
];

export const productAttributeSeed: ProductAttributeCreationAttributes[] = [
  {
    name: "Couleur",
    description: "Couleur du produit (Noir, Blanc, Rouge, Bleu, etc.).",
  },
  {
    name: "Taille",
    description: "Taille du produit (S, M, L, XL, etc.).",
  },
  {
    name: "Pointure",
    description: "Pointure du produit (36, 37, 38, etc.).",
  },
  {
    name: "Matière",
    description:
      "Matière de fabrication du produit (Coton, Cuir, Plastique, etc.).",
  },
  {
    name: "Modèle",
    description: "Modèle ou version du produit.",
  },
  {
    name: "Capacité",
    description: "Capacité du produit (ex. 64 Go, 128 Go, 500 ml).",
  },
  {
    name: "Poids",
    description: "Poids du produit.",
  },
  {
    name: "Dimensions",
    description:
      "Dimensions physiques du produit (longueur, largeur, hauteur).",
  },
  {
    name: "Puissance",
    description: "Puissance électrique du produit (ex. 500 W, 1000 W).",
  },
  {
    name: "Tension",
    description: "Tension électrique du produit (ex. 12 V, 220 V).",
  },
  {
    name: "Compatibilité",
    description: "Appareils ou modèles compatibles avec le produit.",
  },
  {
    name: "Parfum",
    description: "Parfum ou fragrance du produit.",
  },
  {
    name: "Motif",
    description: "Motif ou design visuel du produit.",
  },
  {
    name: "Version",
    description: "Version ou génération du produit.",
  },
  {
    name: "Longueur",
    description: "Longueur du produit.",
  },
  {
    name: "Largeur",
    description: "Largeur du produit.",
  },
  {
    name: "Hauteur",
    description: "Hauteur du produit.",
  },
];
