import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { Gallery } from "@/components/Gallery";
import { Section } from "@/components/Section";
import { ProductListing } from "@/components/ProductListing";
import { SneakerMarquee } from "@/components/SneakerMarquee";
import { homeSlides, products } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sua loja aqui | Tênis, roupas e acessórios" },
      { name: "description", content: "Ofertas personalizadas, coleções em destaque e os produtos em alta da Sua loja aqui." },
      { property: "og:title", content: "Sua loja aqui | Tênis, roupas e acessórios" },
      { property: "og:description", content: "Ofertas personalizadas, coleções em destaque e os produtos em alta." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const collections = [
  { src: "/images/collection-1.png", alt: "Novo drop Supreme", off: "30% OFF" },
  { src: "/images/collection-2.png", alt: "Coleção Adidas", off: "30% OFF" },
  { src: "/images/collection-3.png", alt: "Novo Beats Bass", off: "30% OFF" },
];

function HomePage() {
  return (
    <Layout>
      <Gallery images={homeSlides} width={1440} height={681} className="mx-auto" />

      <SneakerMarquee />

      <div className="container-store flex flex-col gap-16 py-16 lg:gap-20 lg:py-20">
        <Section title="Coleções em destaque" titleAlign="center">
          <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {collections.map((c) => (
              <Link key={c.src} to="/products" className="group relative block overflow-hidden rounded-sm">
                <img
                  src={c.src}
                  alt={c.alt}
                  className="w-full transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-1"
                />
                <span aria-hidden className="shoe-shine" />
                <span className="shoe-badge absolute top-5 left-6 rounded-full bg-badge px-3 py-1 text-sm font-bold text-dark-gray-2">
                  {c.off}
                </span>
                <span className="absolute bottom-6 left-6 rounded-lg bg-background px-6 py-2.5 text-sm font-bold text-primary transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-rubi group-hover:text-primary-foreground">
                  Comprar
                </span>
              </Link>
            ))}
          </div>
        </Section>

        <Section title="Produtos em alta" titleAlign="left" link={{ text: "Ver todos", href: "/products" }}>
          <ProductListing products={products.slice(0, 8)} />
        </Section>
      </div>
    </Layout>
  );
}
