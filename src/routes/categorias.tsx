import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { ProductListing } from "@/components/ProductListing";
import { categoryCounts, departmentMeta, products, trendTags } from "@/data/products";

export const Route = createFileRoute("/categorias")({
  head: () => ({
    meta: [
      { title: "Categorias | Sua loja aqui" },
      { name: "description", content: "Navegue por departamentos, categorias e tendências de moda feminina e masculina na Sua loja aqui." },
      { property: "og:title", content: "Categorias | Sua loja aqui" },
      { property: "og:description", content: "Departamentos, categorias e tendências de moda feminina e masculina." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Layout>
      <div className="container-store flex flex-col gap-14 py-12">
        <header>
          <p className="text-xs font-bold tracking-[0.22em] text-primary uppercase">Navegue</p>
          <h1 className="mt-2 text-3xl font-bold text-dark-gray">Categorias</h1>
          <p className="mt-2 max-w-2xl text-sm text-dark-gray-3">
            Encontre rápido o que procura: departamentos, gênero, categorias de peça e as tendências do momento.
          </p>
        </header>

        <Section title="Departamentos" titleAlign="left">
          <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {departmentMeta.map((d) => (
              <Link
                key={d.name}
                to="/products"
                search={d.search}
                className="group flex flex-col justify-between rounded-sm bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  <h3 className="text-xl font-bold text-dark-gray-2 group-hover:text-primary">{d.label}</h3>
                  <p className="mt-2 text-sm text-dark-gray-3">{d.description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">
                  Ver peças <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Section>

        <Section title="Por gênero" titleAlign="left">
          <div className="grid gap-4 sm:grid-cols-3 lg:gap-6">
            {[
              { label: "Feminino", search: { gender: "Feminino" } },
              { label: "Masculino", search: { gender: "Masculino" } },
              { label: "Unisex", search: { gender: "Unisex" } },
            ].map((g) => (
              <Link
                key={g.label}
                to="/products"
                search={g.search}
                className="group flex items-center justify-between rounded-sm border border-light-gray-2 bg-background px-6 py-5 transition hover:border-primary"
              >
                <span className="text-base font-bold text-dark-gray-2 group-hover:text-primary">{g.label}</span>
                <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </Section>

        <Section title="Todas as categorias" titleAlign="left">
          <div className="flex flex-wrap gap-3">
            {categoryCounts.map((c) => (
              <Link
                key={c.category}
                to="/products"
                search={{ category: c.category }}
                className="group inline-flex items-center gap-2 rounded-full border border-light-gray-2 bg-background px-4 py-2 text-sm font-semibold text-dark-gray-2 transition hover:border-primary hover:text-primary"
              >
                {c.category}
                <span className="rounded-full bg-light-gray-3 px-2 py-0.5 text-[11px] font-bold text-dark-gray-3 group-hover:bg-primary/10 group-hover:text-primary">
                  {c.count}
                </span>
              </Link>
            ))}
          </div>
        </Section>

        <Section title="Tendências" titleAlign="left">
          <div className="flex flex-wrap gap-3">
            {trendTags.map((t) => (
              <Link
                key={t}
                to="/products"
                search={{ tag: t }}
                className="rounded-full bg-dark-gray px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-rubi"
              >
                {t}
              </Link>
            ))}
          </div>
        </Section>

        <Section title="Destaques da loja" titleAlign="left" link={{ text: "Ver todos", href: "/products" }}>
          <ProductListing products={products.slice(0, 8)} />
        </Section>
      </div>
    </Layout>
  );
}
