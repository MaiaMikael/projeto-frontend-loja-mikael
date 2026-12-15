import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Gallery } from "@/components/Gallery";
import { Section } from "@/components/Section";
import { ProductListing } from "@/components/ProductListing";
import { SneakerMarquee } from "@/components/SneakerMarquee";
import { BrandStrip } from "@/components/BrandStrip";
import {
  byGender,
  departmentMeta,
  homeSlides,
  newArrivals,
  products,
  trendingProducts,
} from "@/data/products";
import { storeConfig } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sua loja aqui | Moda feminina e masculina" },
      { name: "description", content: "Roupas, calçados e acessórios femininos e masculinos com as tendências da Shein e da Riachuelo. Ofertas personalizadas e coleções em destaque." },
      { property: "og:title", content: "Sua loja aqui | Moda feminina e masculina" },
      { property: "og:description", content: "Roupas, calçados e acessórios com as tendências de agora." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const collections = [
  {
    src: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80",
    alt: "Novo drop de vestidos femininos",
    off: "30% OFF",
    search: { gender: "Feminino" },
  },
  {
    src: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80",
    alt: "Coleção masculina de camisas e calças",
    off: "30% OFF",
    search: { gender: "Masculino" },
  },
  {
    src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    alt: "Calçados e tênis da estação",
    off: "25% OFF",
    search: { department: "Calçados" },
  },
];

const genderCards = [
  {
    label: "Feminino",
    title: "Moda feminina",
    text: "Vestidos midi, alfaiataria, croppeds e conjuntos plissados.",
    search: { gender: "Feminino" },
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Masculino",
    title: "Moda masculina",
    text: "Oversized, cargo, linho e alfaiataria para o dia a dia.",
    search: { gender: "Masculino" },
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200&q=80",
  },
];

function HomePage() {
  const feminino = byGender("Feminino").slice(0, 8);
  const masculino = byGender("Masculino").slice(0, 8);

  return (
    <Layout>
      <Gallery images={homeSlides} width={1440} height={681} className="mx-auto" />

      <SneakerMarquee />

      <div className="container-store flex flex-col gap-16 py-16 lg:gap-20 lg:py-20">
        {/* Departamentos */}
        <Section title="Compre por departamento" titleAlign="left" link={{ text: "Ver tudo", href: "/products" }}>
          <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {departmentMeta.map((d) => (
              <Link
                key={d.name}
                to="/products"
                search={d.search}
                className="group relative flex flex-col justify-between overflow-hidden rounded-sm bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span aria-hidden className="shoe-shine" />
                <div>
                  <p className="text-xs font-bold tracking-[0.22em] text-primary uppercase">{d.label}</p>
                  <p className="mt-3 text-sm leading-relaxed text-dark-gray-3">{d.description}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-dark-gray-2 transition-colors group-hover:text-primary">
                  Explorar <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Section>

        {/* Coleções em destaque */}
        <Section title="Coleções em destaque" titleAlign="center">
          <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {collections.map((c) => (
              <Link
                key={c.src}
                to="/products"
                search={c.search}
                className="group relative block overflow-hidden rounded-sm"
              >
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

        {/* Feminino / Masculino */}
        <Section title="Para ela e para ele" titleAlign="left">
          <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
            {genderCards.map((g) => (
              <Link
                key={g.label}
                to="/products"
                search={g.search}
                className="group relative flex min-h-[260px] items-end overflow-hidden rounded-sm bg-dark-gray p-8"
              >
                <img
                  src={g.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-700 group-hover:scale-105"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-dark-gray/90 via-dark-gray/30 to-transparent" />
                <div className="relative">
                  <p className="text-xs font-bold tracking-[0.22em] text-badge uppercase">{g.label}</p>
                  <h3 className="mt-2 text-2xl font-bold text-primary-foreground">{g.title}</h3>
                  <p className="mt-2 max-w-sm text-sm text-primary-foreground/80">{g.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 rounded-sm bg-background px-5 py-2.5 text-sm font-bold text-primary transition-transform duration-300 group-hover:translate-x-1">
                    Ver peças <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Section>

        {/* Tendências */}
        <Section
          title="Tendências da estação"
          titleAlign="left"
          link={{ text: "Ver tendências", href: "/products" }}
        >
          <p className="-mt-3 mb-6 inline-flex items-center gap-2 text-sm text-dark-gray-3">
            <Sparkles className="size-4 text-primary" />
            Curadoria inspirada nos lançamentos da Shein e da Riachuelo
          </p>
          <ProductListing products={trendingProducts.slice(0, 8)} />
        </Section>

        <BrandStrip />

        <Section title="Novidades da semana" titleAlign="left" link={{ text: "Ver todos", href: "/products" }}>
          <ProductListing products={newArrivals.slice(0, 4)} />
        </Section>

        <Section title="Moda feminina em alta" titleAlign="left" link={{ text: "Ver feminino", href: "/products" }}>
          <ProductListing products={feminino} />
        </Section>

        <Section title="Moda masculina em alta" titleAlign="left" link={{ text: "Ver masculino", href: "/products" }}>
          <ProductListing products={masculino} />
        </Section>

        <Section title="Produtos em alta" titleAlign="left" link={{ text: "Ver todos", href: "/products" }}>
          <ProductListing products={products.slice(0, 8)} />
        </Section>

        {/* Faixa SaaS / loja parceira */}
        <section className="reveal overflow-hidden rounded-lg bg-dark-gray px-8 py-12 text-primary-foreground lg:px-14">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-bold tracking-[0.22em] text-badge uppercase">Loja pronta para escalar</p>
              <h2 className="mt-3 text-2xl font-bold lg:text-3xl">
                Uma vitrine completa para vender moda online
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">
                Catálogo por departamento, filtros por tendência, carrinho, cadastro de cliente e histórico de
                pedidos. Tudo configurável em um único arquivo para abrir novas lojas em minutos.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/products"
                className="inline-flex h-12 items-center justify-center rounded-sm bg-rubi px-7 text-sm font-bold text-primary-foreground btn-wipe"
              >
                Explorar catálogo
              </Link>
              <a
                href={`mailto:${storeConfig.contact.email}`}
                className="inline-flex h-12 items-center justify-center rounded-sm border border-primary-foreground/30 px-7 text-sm font-bold text-primary-foreground transition hover:bg-primary-foreground/10"
              >
                Falar com a loja
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
