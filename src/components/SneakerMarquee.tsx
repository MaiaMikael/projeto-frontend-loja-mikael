import { Link } from "@tanstack/react-router";
import { products, effectivePrice, formatPrice } from "@/data/products";

const strip = products.slice(0, 8);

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
          <div className="shoe-stage flex size-16 items-center justify-center rounded-full bg-card shadow-sm">
            <img src={p.image} alt={p.name} loading="lazy" className="shoe-float size-12 object-contain" />
          </div>
          <div className="whitespace-nowrap">
            <p className="text-[10px] font-bold tracking-[0.18em] text-light-gray uppercase">{p.brand}</p>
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

/** Esteira rolante de tênis: passa sozinha e pausa quando o mouse encosta. */
export function SneakerMarquee() {
  return (
    <section aria-label="Tênis em destaque" className="overflow-hidden border-y border-light-gray-2 bg-surface py-6">
      <div className="shoe-track flex w-max">
        <Group />
        <Group />
      </div>
    </section>
  );
}
