import { useState } from "react";
import { toast } from "sonner";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { Gallery } from "@/components/Gallery";
import { BuyBox } from "@/components/BuyBox";
import { ProductOptions } from "@/components/ProductOptions";
import { Section } from "@/components/Section";
import { ProductListing } from "@/components/ProductListing";
import { useStore } from "@/lib/store";
import { galleryFor, getProduct, products } from "@/data/products";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} | Sua loja aqui` },
          { name: "description", content: loaderData.product.description.slice(0, 150) },
          { property: "og:title", content: `${loaderData.product.name} | Sua loja aqui` },
          { property: "og:description", content: loaderData.product.description.slice(0, 150) },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Produto indisponível | Sua loja aqui" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <Layout>
      <div className="container-store py-24 text-center">
        <h1 className="text-2xl font-bold text-dark-gray">Produto não encontrado</h1>
        <Link to="/products" className="mt-4 inline-block text-primary underline">Ver todos os produtos</Link>
      </div>
    </Layout>
  ),
  component: ProductViewPage,
});

function ProductViewPage() {
  const { product } = Route.useLoaderData();
  const related = products
    .filter((p) => p.id !== product.id && (p.department === product.department || p.gender === product.gender))
    .slice(0, 4);
  const { addToCart } = useStore();
  const navigate = useNavigate();
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);

  const add = async (goToCart: boolean) => {
    if (!size) return void toast.error("Escolha um tamanho.");
    if (!color) return void toast.error("Escolha uma cor.");
    setBusy(true);
    const ok = await addToCart({ productId: product.id, size, color, quantity });
    setBusy(false);
    if (ok && goToCart) void navigate({ to: "/carrinho" });
  };

  return (
    <Layout>
      <div className="container-store py-8 lg:py-10">
        <nav className="mb-6 text-sm text-dark-gray-2" aria-label="Você está em">
          <Link to="/" className="font-bold hover:text-primary">Home</Link> /{" "}
          <Link to="/products" className="font-bold hover:text-primary">Produtos</Link> /{" "}
          <Link to="/products" search={{ department: product.department }} className="font-bold hover:text-primary">
            {product.department}
          </Link>{" "}
          / {product.category} / <span className="text-light-gray">{product.name}</span>
        </nav>
        <div className="flex flex-col gap-10 lg:flex-row">
          <Gallery key={product.id} images={galleryFor(product)} showThumbs width={700} height={570} radius="4px" className="lg:flex-[0_1_700px]" />
          <div className="flex-1">
            <BuyBox
              name={product.name}
              reference={product.reference}
              stars={product.stars}
              rating={product.rating}
              price={product.price}
              priceDiscount={product.priceDiscount}
              description={product.description}
              quantity={quantity}
              onQuantityChange={setQuantity}
              onAddToCart={() => void add(false)}
              onBuy={() => void add(true)}
              busy={busy}
            >
              <div>
                <h2 className="mb-2 text-sm font-bold text-light-gray">
                  {product.department === "Calçados" ? "Numeração" : "Tamanho"}
                </h2>
                <ProductOptions options={product.sizes} shape="square" radius="4px" type="text" onChange={setSize} />
              </div>
              <div>
                <h2 className="mb-2 text-sm font-bold text-light-gray">Cor</h2>
                <ProductOptions
                  options={product.colors.map((c) => c.hex)}
                  shape="circle"
                  type="color"
                  onChange={setColor}
                />
                <p className="mt-2 text-xs text-light-gray">
                  {product.colors.map((c) => c.name).join(" · ")}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((t) => (
                  <Link
                    key={t}
                    to="/products"
                    search={{ tag: t }}
                    className="rounded-full border border-light-gray-2 px-3 py-1 text-xs font-semibold text-dark-gray-3 transition hover:border-primary hover:text-primary"
                  >
                    #{t}
                  </Link>
                ))}
              </div>
            </BuyBox>
          </div>
        </div>
        <Section title="Você também vai gostar" titleAlign="left" link={{ text: "Ver todos", href: "/products" }} className="mt-20">
          <ProductListing products={related} />
        </Section>
      </div>
    </Layout>
  );
}
