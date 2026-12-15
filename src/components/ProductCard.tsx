import { Link } from "@tanstack/react-router";
import { formatPrice } from "@/data/products";
import { imageFallback } from "@/lib/product-image";

export interface ProductCardProps {
  id?: string | undefined;
  name: string;
  image: string;
  price: number;
  priceDiscount?: number | undefined;
  category?: string | undefined;
  badge?: string | undefined;
  gender?: string | undefined;
}

export function ProductCard({ id, name, image, price, priceDiscount, category, badge, gender }: ProductCardProps) {
  const discount = priceDiscount ? Math.round((1 - priceDiscount / price) * 100) : 0;
  const body = (
    <>
      <div className="relative flex aspect-[292/321] items-center justify-center overflow-hidden rounded-sm bg-card transition-[transform,box-shadow] duration-500 group-hover:-translate-y-2 group-hover:shadow-xl">
        {discount > 0 && (
          <span className="shoe-badge absolute top-3 left-3 z-10 rounded-full bg-badge px-3 py-1 text-xs font-bold text-dark-gray-2 lg:text-sm">
            {discount}% OFF
          </span>
        )}
        {badge && (
          <span className="absolute top-3 right-3 z-10 rounded-full bg-dark-gray px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-primary-foreground uppercase">
            {badge}
          </span>
        )}

        {/* sombra no chão que respira junto com a peça */}
        <span
          aria-hidden
          className="shoe-shadow pointer-events-none absolute bottom-6 left-1/2 h-3 w-1/2 rounded-full"
        />

        {/* palco: inclina e cresce no hover; dentro dele a peça flutua e gira */}
        <div className="shoe-stage relative flex h-full w-full items-center justify-center">
          <img
            src={image}
            alt={name}
            loading="lazy"
            onError={(e) => {
              const el = e.currentTarget;
              const fallback = imageFallback(id ?? name);
              if (el.src !== fallback) el.src = fallback;
            }}
            className="shoe-float h-[88%] w-[88%] rounded-sm object-cover shadow-sm"
          />
        </div>

        {/* brilho diagonal passando no hover */}
        <span aria-hidden className="shoe-shine" />

        {/* chamada que sobe no hover */}
        <span className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-4 rounded-sm bg-rubi px-3 py-2 text-center text-xs font-bold text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          Ver produto
        </span>
      </div>
      {(category || gender) && (
        <p className="mt-3 text-xs font-bold text-light-gray">
          {[category, gender].filter(Boolean).join(" · ")}
        </p>
      )}
      <h3 className="mt-1 text-base text-dark-gray-2 transition-colors duration-300 group-hover:text-primary lg:text-2xl">
        {name}
      </h3>
      <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
        {priceDiscount ? (
          <>
            <span className="text-base text-light-gray line-through lg:text-2xl">{formatPrice(price)}</span>
            <span className="text-base font-bold text-dark-gray lg:text-2xl">{formatPrice(priceDiscount)}</span>
          </>
        ) : (
          <span className="text-base font-bold text-dark-gray lg:text-2xl">{formatPrice(price)}</span>
        )}
      </div>
    </>
  );
  return id ? (
    <Link to="/product/$id" params={{ id }} className="reveal group block">{body}</Link>
  ) : (
    <div className="reveal group">{body}</div>
  );
}
