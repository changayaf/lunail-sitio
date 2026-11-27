// Import category images
import categoryEsmaltes from "@/assets/category-esmaltes.jpg";
import categoryHerramientas from "@/assets/category-herramientas.jpg";
import categoryDecoraciones from "@/assets/category-decoraciones.jpg";
import categoryTratamientos from "@/assets/category-tratamientos.jpg";

// Import product images
import productEsmalteGelRosa from "@/assets/product-esmalte-gel-rosa.jpg";
import productLimas from "@/assets/product-limas.jpg";
import productCristales from "@/assets/product-cristales.jpg";
import productAceite from "@/assets/product-aceite.jpg";
import productEsmalteRojo from "@/assets/product-esmalte-rojo.jpg";
import productEmpujador from "@/assets/product-empujador.jpg";
import productStickers from "@/assets/product-stickers.jpg";
import productFortalecedor from "@/assets/product-fortalecedor.jpg";

export interface Category {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  productCount: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
}

export const categories: Category[] = [
  {
    id: "esmaltes",
    name: "Esmaltes",
    description: "Colores vibrantes y duraderos para expresar tu personalidad",
    imageUrl: categoryEsmaltes,
    productCount: 45,
  },
  {
    id: "herramientas",
    name: "Herramientas",
    description: "Instrumentos profesionales para el cuidado perfecto de tus uñas",
    imageUrl: categoryHerramientas,
    productCount: 28,
  },
  {
    id: "decoraciones",
    name: "Decoraciones",
    description: "Brillantes, gemas y diseños para crear nail art único",
    imageUrl: categoryDecoraciones,
    productCount: 62,
  },
  {
    id: "tratamientos",
    name: "Tratamientos",
    description: "Cuidado y fortalecimiento para uñas saludables",
    imageUrl: categoryTratamientos,
    productCount: 18,
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Esmalte Gel Rosa Pastel",
    price: 12.99,
    description: "Esmalte gel de larga duración con acabado brillante. Fórmula sin tolueno ni formaldehído.",
    imageUrl: productEsmalteGelRosa,
    category: "Esmaltes",
  },
  {
    id: "2",
    name: "Set de Limas Profesionales",
    price: 8.50,
    description: "Conjunto de 7 limas de diferentes granos para dar forma y pulir perfectamente.",
    imageUrl: productLimas,
    category: "Herramientas",
  },
  {
    id: "3",
    name: "Cristales Swarovski Mix",
    price: 15.99,
    description: "Colección de cristales brillantes en varios tamaños para decoración profesional.",
    imageUrl: productCristales,
    category: "Decoraciones",
  },
  {
    id: "4",
    name: "Aceite de Cutícula Nutritivo",
    price: 9.99,
    description: "Aceite con vitamina E y aceite de argán para cutículas suaves e hidratadas.",
    imageUrl: productAceite,
    category: "Tratamientos",
  },
  {
    id: "5",
    name: "Esmalte Rojo Pasión",
    price: 11.99,
    description: "Color intenso y vibrante que dura hasta 2 semanas. Fórmula profesional.",
    imageUrl: productEsmalteRojo,
    category: "Esmaltes",
  },
  {
    id: "6",
    name: "Empujador de Cutículas",
    price: 5.99,
    description: "Instrumento de acero inoxidable de doble punta para cutículas perfectas.",
    imageUrl: productEmpujador,
    category: "Herramientas",
  },
  {
    id: "7",
    name: "Stickers Florales Deluxe",
    price: 4.99,
    description: "Set de 12 hojas con diseños florales y mariposas para nail art creativo.",
    imageUrl: productStickers,
    category: "Decoraciones",
  },
  {
    id: "8",
    name: "Fortalecedor de Uñas",
    price: 13.99,
    description: "Tratamiento intensivo que fortalece y protege las uñas débiles y quebradizas.",
    imageUrl: productFortalecedor,
    category: "Tratamientos",
  },
];
