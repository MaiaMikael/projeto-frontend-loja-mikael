import { Link } from "@tanstack/react-router";
import { effectivePrice, formatPrice, trendingProducts } from "@/data/products";

const strip = trendingProducts.slice(0, 10);

function Group() {
  return (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {strip.map((p) => (
        <Link
          key={p.id}
          to="/product/$id"
          params={{ id: p.id }}
          className="group flex shrink-0 items-center gap-4"
        >
          <div className="shoe-stage flex size-16 items-center justify-center overflow-hidden rounded-full bg-card shadow-sm">
            <img src={p.image} alt={p.name} loading="lazy" className="shoe-float size-14 rounded-full object-cover" />
          </div>
          <div className="whitespace-nowrap">
            <p className="text-[10px] font-bold tracking-[0.18em] text-light-gray uppercase">
              {p.brand} · {p.department}
            </p>
            <p className="text-sm font-semibold text-dark-gray-2 transition-colors group-hover:text-primary">
              {p.name}
            </p>
            <p className="text-xs font-bold text-primary">{formatPrice(effectivePrice(p))}</p>
          </div>
          <span aria-hidden className="size-1.5 rounded-full bg-primary/35" />
        </Link>
      ))}
    </div>
  );
}

/** Esteira rolante de destaques: passa sozinha e pausa quando o mouse encosta. */
export function SneakerMarquee() {
  return (
    <section aria-label="Destaques da loja" className="overflow-hidden border-y border-light-gray-2 bg-surface py-6">
      <div className="shoe-track flex w-max">
        <Group />
        <Group />
      </div>
    </section>
  );
}
