/**
 * Configuração white-label da loja.
 *
 * Tudo o que muda de cliente para cliente (nome, marca, contato, redes, moeda,
 * frete grátis, mensagens de promoção e catálogo) vive aqui. Para transformar
 * este projeto em uma nova loja do SaaS basta trocar este objeto — nenhum
 * componente precisa ser reescrito.
 */
export interface StoreTheme {
  primary: string;
  primaryDeep: string;
  accent: string;
}

export interface StoreConfig {
  /** Identificador do tenant (usado em analytics, pedidos e futuras integrações). */
  tenantId: string;
  name: string;
  nameHighlight: string;
  tagline: string;
  description: string;
  logoUrl: string;
  contact: {
    address: string;
    phone: string;
    whatsapp: string;
    email: string;
  };
  socials: { label: string; href: string }[];
  currency: "BRL";
  freeShippingFrom: number;
  installments: number;
  theme: StoreTheme;
  promos: { text: string; href: "/" | "/products" | "/categorias" | "/carrinho" | "/pedidos" }[];
  /** Marcas e referências de moda que a loja trabalha. */
  partnerBrands: { name: string; logo?: string }[];
}

export const storeConfig: StoreConfig = {
  tenantId: "loja-mikael-maia",
  name: "Sua",
  nameHighlight: "loja aqui",
  tagline: "Moda masculina e feminina com as tendências de agora",
  description:
    "Roupas, calçados e acessórios masculinos e femininos com as tendências da Shein e da Riachuelo: vestidos, alfaiataria, oversized, cargo e muito mais.",
  logoUrl: "https://054b8bb7.sslip.io/uploads/logo_shein_com_88b44f6ec2.png",
  contact: {
    address: "Av. Santos Dumont, 1510 - 1 andar - Aldeota, Fortaleza - CE, 60150-161",
    phone: "(85) 3051-3411",
    whatsapp: "(85) 99999-2025",
    email: "atendimento@sualojaaqui.com.br",
  },
  socials: [
    { label: "Instagram", href: "https://instagram.com/mikaelnexmaia" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Twitter", href: "https://twitter.com" },
  ],
  currency: "BRL",
  freeShippingFrom: 299,
  installments: 12,
  theme: {
    primary: "#d90429",
    primaryDeep: "#8e0e2a",
    accent: "#d9c7b0",
  },
  promos: [
    { text: "Frete grátis acima de R$ 299", href: "/products" },
    { text: "Novo drop de roupas femininas com 30% OFF", href: "/products" },
    { text: "Até 12x sem juros em toda a loja", href: "/products" },
  ],
  partnerBrands: [
    { name: "Shein", logo: "https://054b8bb7.sslip.io/uploads/logo_shein_com_88b44f6ec2.png" },
    { name: "Riachuelo" },
    { name: "Zara" },
    { name: "Renner" },
    { name: "C&A" },
    { name: "Amaro" },
    { name: "Nike" },
    { name: "Adidas" },
    { name: "Puma" },
    { name: "K-Swiss" },
  ],
};

export const storeName = `${storeConfig.name} ${storeConfig.nameHighlight}`;
