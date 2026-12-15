import { storeConfig } from "@/lib/site";

/** Faixa de marcas e referências de moda que a loja trabalha. */
export function BrandStrip() {
  return (
    <section aria-label="Marcas parceiras" className="reveal rounded-lg border border-light-gray-2 bg-background py-8">
      <p className="text-center text-xs font-bold tracking-[0.22em] text-light-gray uppercase">
        Marcas e referências que você encontra aqui
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-5 px-6">
        {storeConfig.partnerBrands.map((b) => (
          <span
            key={b.name}
            className="text-lg font-extrabold tracking-tight text-dark-gray-3 transition-colors hover:text-primary lg:text-xl"
          >
            {b.name}
          </span>
        ))}
      </div>
    </section>
  );
}
