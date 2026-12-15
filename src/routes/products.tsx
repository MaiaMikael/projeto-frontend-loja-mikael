import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Section } from "@/components/Section";
import { ProductListing } from "@/components/ProductListing";
import { FilterGroup } from "@/components/FilterGroup";
import { filterProducts, products, trendTags, type SortOrder } from "@/data/products";

interface ProductsSearch {
  q?: string | undefined;
  gender?: string | undefined;
  department?: string | undefined;
  category?: string | undefined;
  tag?: string | undefined;
}

const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

export const Route = createFileRoute("/products")({
  validateSearch: (s: Record<string, unknown>): ProductsSearch => ({
    q: str(s["q"]),
    gender: str(s["gender"]),
    department: str(s["department"]),
    category: str(s["category"]),
    tag: str(s["tag"]),
  }),
  head: () => ({
    meta: [
      { title: "Produtos | Sua loja aqui" },
      { name: "description", content: "Roupas, calçados e acessórios femininos e masculinos na Sua loja aqui. Filtre por marca, categoria, gênero e tendência." },
      { property: "og:title", content: "Produtos | Sua loja aqui" },
      { property: "og:description", content: "Filtre e ordene roupas, calçados e acessórios femininos e masculinos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductListingPage,
});

const unique = (key: "brand" | "category" | "department") =>
  [...new Set(products.map((p) => p[key]))].map((text) => ({ text }));

function ProductListingPage() {
  const { q, gender, department, category, tag } = Route.useSearch();
  const navigate = useNavigate();
  const [sort, setSort] = useState<SortOrder>("menor");
  const [brands, setBrands] = useState<string[]>([]);
  const [categories, setCategories] = useState<string[]>(category ? [category] : []);
  const [genders, setGenders] = useState<string[]>(gender ? [gender] : []);
  const [departments, setDepartments] = useState<string[]>(department ? [department] : []);
  const [tags, setTags] = useState<string[]>(tag ? [tag] : []);
  const [showFilters, setShowFilters] = useState(false);

  const result = filterProducts(products, { q, brands, categories, genders, departments, tags, sort });
  const activeChips = [
    q ? { label: `Busca: ${q}`, clear: () => navigate({ to: "/products", search: {} }) } : null,
    gender ? { label: gender, clear: () => setGenders([]) } : null,
    department ? { label: department, clear: () => setDepartments([]) } : null,
    category ? { label: category, clear: () => setCategories([]) } : null,
    tag ? { label: tag, clear: () => setTags([]) } : null,
  ].filter((c): c is { label: string; clear: () => void } => c !== null);

  return (
    <Layout>
      <div className="container-store py-10">
        <header className="mb-8">
          <p className="text-xs font-bold tracking-[0.22em] text-primary uppercase">Vitrine</p>
          <h1 className="mt-2 text-3xl font-bold text-dark-gray">
            {department ?? (gender ? `Moda ${gender}` : "Todas as peças")}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-dark-gray-3">
            Roupas, calçados e acessórios com as tendências que estão bombando na Shein e na Riachuelo.
          </p>
        </header>

        {activeChips.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {activeChips.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={c.clear}
                className="inline-flex items-center gap-2 rounded-full border border-light-gray-2 bg-background px-3 py-1 text-xs font-semibold text-dark-gray-2 transition hover:border-primary hover:text-primary"
              >
                {c.label} <span aria-hidden>×</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => navigate({ to: "/products", search: {} })}
              className="text-xs text-primary underline"
            >
              limpar tudo
            </button>
          </div>
        )}

        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="flex w-full flex-col gap-6 lg:w-[308px] lg:shrink-0">
            <label className="flex h-[60px] items-center gap-2 rounded-sm border border-dark-gray-2 px-4 text-base text-dark-gray-2">
              <span className="font-bold">Ordenar por:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOrder)}
                className="flex-1 cursor-pointer bg-transparent text-dark-gray-2 outline-none"
              >
                <option value="menor">Menor preço</option>
                <option value="maior">Maior preço</option>
              </select>
            </label>
            <button
              type="button"
              onClick={() => setShowFilters((s) => !s)}
              className="inline-flex items-center gap-2 self-start rounded-sm bg-rubi px-4 py-2 text-sm font-bold text-primary-foreground lg:hidden"
            >
              <SlidersHorizontal className="size-4" /> Filtrar
            </button>
            <div className={`${showFilters ? "block" : "hidden"} rounded-sm bg-background p-7 lg:block`}>
              <h2 className="text-base font-bold text-dark-gray-2">Filtrar por</h2>
              <hr className="my-5 border-light-gray-2" />
              <FilterGroup title="Departamento" inputType="checkbox" options={unique("department")} selected={departments} onChange={setDepartments} />
              <FilterGroup
                title="Gênero"
                inputType="checkbox"
                options={[{ text: "Feminino" }, { text: "Masculino" }, { text: "Unisex" }]}
                selected={genders}
                onChange={setGenders}
              />
              <FilterGroup title="Categoria" inputType="checkbox" options={unique("category")} selected={categories} onChange={setCategories} />
              <FilterGroup title="Marca" inputType="checkbox" options={unique("brand")} selected={brands} onChange={setBrands} />
              <FilterGroup
                title="Tendência"
                inputType="checkbox"
                options={trendTags.map((t) => ({ text: t }))}
                selected={tags}
                onChange={setTags}
              />
            </div>
          </aside>
          <div className="flex-1">
            <Section title={`${result.length} ${result.length === 1 ? "produto encontrado" : "produtos encontrados"}`} titleAlign="left">
              {result.length ? (
                <ProductListing products={result} columns={3} />
              ) : (
                <p className="py-16 text-center text-light-gray">Nenhum produto encontrado com esses filtros.</p>
              )}
            </Section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
