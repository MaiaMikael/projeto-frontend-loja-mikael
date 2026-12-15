import { productGallery, productImage } from "@/lib/product-image";

export type Gender = "Masculino" | "Feminino" | "Unisex";
export type Department = "Roupas" | "Calçados" | "Acessórios";
export type ProductBadge = "Tendência" | "Novo" | "Best-seller" | "Últimas peças";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  gender: Gender;
  department: Department;
  image: string;
  price: number;
  priceDiscount?: number | undefined;
  reference: string;
  stars: number;
  rating: number;
  description: string;
  sizes: string[];
  colors: ProductColor[];
  badge?: ProductBadge | undefined;
  tags: string[];
  collection: string;
}

const C = {
  preto: { name: "Preto", hex: "#1C1C1C" },
  off: { name: "Off white", hex: "#F2EDE4" },
  areia: { name: "Areia", hex: "#D9C7B0" },
  caramelo: { name: "Caramelo", hex: "#A9713F" },
  vinho: { name: "Vinho", hex: "#7B1E3B" },
  oliva: { name: "Oliva", hex: "#6B7A4F" },
  jeans: { name: "Azul jeans", hex: "#4A6C8C" },
  rosa: { name: "Rosa chá", hex: "#E3B7B7" },
  lilas: { name: "Lilás", hex: "#B7A6D6" },
  prata: { name: "Prata", hex: "#C9CDD2" },
  branco: { name: "Branco", hex: "#FFFFFF" },
  grafite: { name: "Grafite", hex: "#4A4A4A" },
  rubi: { name: "Rubi", hex: "#D90429" },
} as const;

const CLOTHING_SIZES = ["PP", "P", "M", "G", "GG"];

const shoeSizes = (g: Gender) =>
  g === "Feminino"
    ? ["34", "35", "36", "37", "38", "39"]
    : g === "Masculino"
      ? ["39", "40", "41", "42", "43", "44"]
      : ["36", "37", "38", "39", "40", "41", "42", "43"];

interface Draft {
  name: string;
  category: string;
  brand: string;
  gender: Gender;
  department: Department;
  price: number;
  off?: number;
  badge?: ProductBadge;
  tags?: string[];
  collection?: string;
  sizes?: string[];
  colors?: ProductColor[];
}

const drafts: Draft[] = [
  // ===== ROUPAS FEMININAS — tendências Shein / Riachuelo =====
  { name: "Vestido Midi Canelado com Fenda", category: "Vestidos", brand: "Riachuelo", gender: "Feminino", department: "Roupas", price: 149.9, off: 0.33, badge: "Tendência", tags: ["canelado", "midi", "verão"], collection: "Tendências da estação", colors: [C.preto, C.vinho, C.areia] },
  { name: "Conjunto Cropped + Saia Plissada", category: "Conjuntos", brand: "Shein", gender: "Feminino", department: "Roupas", price: 189.9, off: 0.26, badge: "Tendência", tags: ["conjunto", "plissado", "festa"], collection: "Tendências da estação", colors: [C.lilas, C.off, C.preto] },
  { name: "Blusa Oversized de Alfaiataria", category: "Blusas", brand: "Riachuelo", gender: "Feminino", department: "Roupas", price: 129.9, tags: ["alfaiataria", "oversized", "trabalho"], collection: "Essenciais", colors: [C.off, C.preto, C.oliva] },
  { name: "Calça Wide Leg Cintura Alta", category: "Calças", brand: "Shein", gender: "Feminino", department: "Roupas", price: 159.9, off: 0.25, badge: "Best-seller", tags: ["wide leg", "cintura alta", "casual"], collection: "Essenciais", colors: [C.preto, C.areia, C.jeans] },
  { name: "Slip Dress de Cetim", category: "Vestidos", brand: "Zara", gender: "Feminino", department: "Roupas", price: 229.9, badge: "Novo", tags: ["cetim", "slip dress", "noite"], collection: "Novidades", colors: [C.vinho, C.prata, C.preto] },
  { name: "Jaqueta Corta-Vento Cropped", category: "Jaquetas", brand: "Renner", gender: "Feminino", department: "Roupas", price: 199.9, off: 0.25, badge: "Novo", tags: ["corta-vento", "esportivo", "cropped"], collection: "Novidades", colors: [C.rubi, C.preto, C.off] },
  { name: "Saia Midi Plissada Metalizada", category: "Saias", brand: "Shein", gender: "Feminino", department: "Roupas", price: 139.9, badge: "Tendência", tags: ["plissado", "metalizado", "festa"], collection: "Tendências da estação", colors: [C.prata, C.rosa, C.preto] },
  { name: "Top Canelado Básico", category: "Blusas", brand: "C&A", gender: "Feminino", department: "Roupas", price: 59.9, tags: ["básico", "canelado", "verão"], collection: "Essenciais", colors: [C.branco, C.preto, C.rosa] },
  { name: "Calça Cargo Feminina Utilitária", category: "Calças", brand: "Shein", gender: "Feminino", department: "Roupas", price: 179.9, off: 0.28, badge: "Best-seller", tags: ["cargo", "utilitário", "streetwear"], collection: "Tendências da estação", colors: [C.oliva, C.preto, C.areia] },
  { name: "Body de Renda Manga Longa", category: "Blusas", brand: "Riachuelo", gender: "Feminino", department: "Roupas", price: 99.9, tags: ["renda", "body", "noite"], collection: "Essenciais", colors: [C.preto, C.vinho, C.off] },

  // ===== ROUPAS MASCULINAS — tendências Shein / Riachuelo =====
  { name: "Camiseta Oversized Estampada", category: "Camisetas", brand: "Shein", gender: "Masculino", department: "Roupas", price: 79.9, off: 0.25, badge: "Tendência", tags: ["oversized", "streetwear", "estampa"], collection: "Tendências da estação", colors: [C.preto, C.off, C.grafite] },
  { name: "Calça Cargo Masculina Six Pockets", category: "Calças", brand: "Riachuelo", gender: "Masculino", department: "Roupas", price: 189.9, tags: ["cargo", "utilitário", "streetwear"], collection: "Essenciais", colors: [C.oliva, C.preto, C.areia] },
  { name: "Camisa de Linho Manga Curta", category: "Camisas", brand: "Riachuelo", gender: "Masculino", department: "Roupas", price: 149.9, off: 0.27, badge: "Novo", tags: ["linho", "verão", "resort"], collection: "Novidades", colors: [C.off, C.areia, C.oliva] },
  { name: "Conjunto Moletom Blusão + Calça", category: "Conjuntos", brand: "Shein", gender: "Masculino", department: "Roupas", price: 259.9, off: 0.23, badge: "Best-seller", tags: ["moletom", "conjunto", "inverno"], collection: "Tendências da estação", colors: [C.grafite, C.preto, C.areia] },
  { name: "Jaqueta Jeans Oversized", category: "Jaquetas", brand: "Renner", gender: "Masculino", department: "Roupas", price: 249.9, tags: ["jeans", "oversized", "meia estação"], collection: "Essenciais", colors: [C.jeans, C.preto] },
  { name: "Bermuda Sarja Slim", category: "Bermudas", brand: "C&A", gender: "Masculino", department: "Roupas", price: 99.9, tags: ["sarja", "verão", "casual"], collection: "Essenciais", colors: [C.areia, C.preto, C.oliva] },
  { name: "Polo Piquet Premium", category: "Camisas", brand: "Riachuelo", gender: "Masculino", department: "Roupas", price: 119.9, tags: ["polo", "piquet", "trabalho"], collection: "Essenciais", colors: [C.branco, C.preto, C.vinho] },
  { name: "Camiseta Básica Algodão Pima", category: "Camisetas", brand: "Amaro", gender: "Masculino", department: "Roupas", price: 69.9, tags: ["básico", "algodão", "essencial"], collection: "Essenciais", colors: [C.branco, C.preto, C.grafite] },
  { name: "Calça de Alfaiataria Masculina", category: "Calças", brand: "Zara", gender: "Masculino", department: "Roupas", price: 229.9, off: 0.22, badge: "Tendência", tags: ["alfaiataria", "social", "trabalho"], collection: "Tendências da estação", colors: [C.preto, C.grafite, C.areia] },
  { name: "Blusão Corta-Vento Tech", category: "Jaquetas", brand: "Shein", gender: "Masculino", department: "Roupas", price: 219.9, badge: "Novo", tags: ["corta-vento", "tech", "esportivo"], collection: "Novidades", colors: [C.preto, C.rubi, C.oliva] },

  // ===== CALÇADOS =====
  { name: "K-Swiss V8 - Masculino", category: "Tênis", brand: "K-Swiss", gender: "Masculino", department: "Calçados", price: 200, off: 0.5, tags: ["tênis", "casual"], collection: "Essenciais", colors: [C.branco, C.preto] },
  { name: "Nike Air Max - Feminino", category: "Tênis", brand: "Nike", gender: "Feminino", department: "Calçados", price: 499.9, off: 0.3, badge: "Best-seller", tags: ["tênis", "corrida"], collection: "Essenciais", colors: [C.rosa, C.branco, C.preto] },
  { name: "Adidas Runfalcon - Unisex", category: "Esporte e lazer", brand: "Adidas", gender: "Unisex", department: "Calçados", price: 299.9, tags: ["tênis", "esporte"], collection: "Essenciais", colors: [C.preto, C.branco] },
  { name: "Puma Smash V2 - Masculino", category: "Casual", brand: "Puma", gender: "Masculino", department: "Calçados", price: 259.9, off: 0.23, tags: ["tênis", "casual"], collection: "Essenciais", colors: [C.branco, C.grafite] },
  { name: "Nike Revolution 6 - Masculino", category: "Corrida", brand: "Nike", gender: "Masculino", department: "Calçados", price: 349.9, tags: ["tênis", "corrida"], collection: "Essenciais", colors: [C.preto, C.oliva] },
  { name: "Adidas Grand Court - Feminino", category: "Casual", brand: "Adidas", gender: "Feminino", department: "Calçados", price: 399.9, off: 0.3, badge: "Tendência", tags: ["tênis", "casual"], collection: "Tendências da estação", colors: [C.branco, C.rosa] },
  { name: "K-Swiss Court - Unisex", category: "Utilitário", brand: "K-Swiss", gender: "Unisex", department: "Calçados", price: 189.9, tags: ["tênis", "utilitário"], collection: "Essenciais", colors: [C.branco, C.preto] },
  { name: "Calenciaga Speed - Feminino", category: "Tênis", brand: "Calenciaga", gender: "Feminino", department: "Calçados", price: 899.9, off: 0.17, badge: "Novo", tags: ["tênis", "luxo"], collection: "Novidades", colors: [C.preto, C.prata] },

  // ===== ACESSÓRIOS =====
  { name: "Bolsa Tote Estruturada", category: "Bolsas", brand: "Shein", gender: "Feminino", department: "Acessórios", price: 159.9, off: 0.25, badge: "Tendência", tags: ["bolsa", "tote", "trabalho"], collection: "Tendências da estação", colors: [C.caramelo, C.preto, C.off] },
  { name: "Óculos de Sol Retrô", category: "Óculos", brand: "Riachuelo", gender: "Unisex", department: "Acessórios", price: 89.9, tags: ["óculos", "retrô", "verão"], collection: "Essenciais", colors: [C.preto, C.caramelo] },
  { name: "Cinto de Fivela Quadrada", category: "Cintos", brand: "C&A", gender: "Unisex", department: "Acessórios", price: 69.9, tags: ["cinto", "couro", "básico"], collection: "Essenciais", colors: [C.preto, C.caramelo] },
  { name: "Boné Trucker Aba Curva", category: "Bonés", brand: "Shein", gender: "Unisex", department: "Acessórios", price: 59.9, badge: "Novo", tags: ["boné", "streetwear"], collection: "Novidades", colors: [C.preto, C.off, C.rubi] },
];

const defaultSizes = (d: Draft): string[] => {
  if (d.department === "Calçados") return shoeSizes(d.gender);
  if (d.department === "Acessórios") return ["Único"];
  return CLOTHING_SIZES;
};

const describe = (d: Draft) => {
  const publico = d.gender === "Feminino" ? "feminina" : d.gender === "Masculino" ? "masculina" : "unissex";
  const destaque = d.tags?.length ? ` Destaques: ${d.tags.join(", ")}.` : "";
  return `${d.name} da ${d.brand}, modelagem ${publico} com caimento confortável e acabamento premium.${destaque} Peça-chave para montar looks atuais e acompanhar as tendências da estação.`;
};

export const products: Product[] = drafts.map((d, i) => ({
  id: String(i + 1),
  name: d.name,
  category: d.category,
  brand: d.brand,
  gender: d.gender,
  department: d.department,
  image: productImage(d.category, i + 1),
  price: d.price,
  ...(d.off ? { priceDiscount: Number((d.price * (1 - d.off)).toFixed(2)) } : {}),
  reference: `38416711${String(i + 1).padStart(2, "0")}`,
  stars: Number((4 + ((i * 3) % 10) / 10).toFixed(1)),
  rating: 50 + i * 17,
  description: describe(d),
  sizes: d.sizes ?? defaultSizes(d),
  colors: d.colors ?? [C.preto, C.off],
  ...(d.badge ? { badge: d.badge } : {}),
  tags: d.tags ?? [],
  collection: d.collection ?? "Essenciais",
}));

/** Galeria da página do produto: fotos aleatórias da mesma categoria da peça. */
export const galleryFor = (p: Pick<Product, "category" | "id">) => productGallery(p.category, p.id);

export const productImages = galleryFor({ category: "Vestidos", id: "1" });

/** Banner da home: moda feminina, masculina, calçados e acessórios em ordem aleatória. */
export const homeSlides = [
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1600&q=80",
].map((src) => ({ src }));

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export const effectivePrice = (p: Pick<Product, "price" | "priceDiscount">) => p.priceDiscount ?? p.price;

export type SortOrder = "menor" | "maior";

export interface ProductFilters {
  q?: string | undefined;
  brands?: string[] | undefined;
  categories?: string[] | undefined;
  genders?: string[] | undefined;
  departments?: string[] | undefined;
  tags?: string[] | undefined;
  sort?: SortOrder | undefined;
}

export interface ProductSearch {
  q?: string | undefined;
  gender?: string | undefined;
  department?: string | undefined;
  category?: string | undefined;
  tag?: string | undefined;
}

export function filterProducts(list: Product[], f: ProductFilters): Product[] {
  const q = f.q?.trim().toLowerCase();
  const out = list.filter(
    (p) =>
      (!q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q))) &&
      (!f.brands?.length || f.brands.includes(p.brand)) &&
      (!f.categories?.length || f.categories.includes(p.category)) &&
      (!f.genders?.length || f.genders.includes(p.gender)) &&
      (!f.departments?.length || f.departments.includes(p.department)) &&
      (!f.tags?.length || f.tags.some((t) => p.tags.includes(t) || p.badge === t || p.collection === t)),
  );
  if (f.sort === "menor") out.sort((a, b) => effectivePrice(a) - effectivePrice(b));
  if (f.sort === "maior") out.sort((a, b) => effectivePrice(b) - effectivePrice(a));
  return out;
}

export const formatPrice = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const departments: Department[] = ["Roupas", "Calçados", "Acessórios"];

export const departmentMeta: {
  name: Department;
  label: string;
  description: string;
  search: ProductSearch;
}[] = [
  {
    name: "Roupas",
    label: "Roupas",
    description: "Vestidos, alfaiataria, croppeds, camisetas oversized e conjuntos.",
    search: { department: "Roupas" },
  },
  {
    name: "Calçados",
    label: "Calçados",
    description: "Tênis de corrida, casual e streetwear para todos os estilos.",
    search: { department: "Calçados" },
  },
  {
    name: "Acessórios",
    label: "Acessórios",
    description: "Bolsas, óculos, cintos e bonés que fecham o look.",
    search: { department: "Acessórios" },
  },
];

export const trendTags = [
  "Tendência",
  "Novo",
  "Best-seller",
  "oversized",
  "alfaiataria",
  "cargo",
  "plissado",
  "streetwear",
  "verão",
] as const;

export const trendingProducts = products.filter(
  (p) => p.badge === "Tendência" || p.badge === "Best-seller",
);

export const newArrivals = products.filter((p) => p.badge === "Novo");

export const byGender = (g: Gender) => products.filter((p) => p.gender === g || p.gender === "Unisex");

export const categoryCounts = [...new Set(products.map((p) => p.category))]
  .map((category) => ({
    category,
    count: products.filter((p) => p.category === category).length,
    department: products.find((p) => p.category === category)?.department ?? "Roupas",
  }))
  .sort((a, b) => b.count - a.count);
