import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { storeConfig } from "@/lib/site";

// Avisos de promoção que passam sozinhos no topo da loja, acima do menu.
// Vêm da configuração da loja (white-label): cada cliente edita em src/lib/site.ts.
export const promoMessages = storeConfig.promos;

const ROTATE_MS = 3500;

function prefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function PromoBar() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(true);
  const [paused, setPaused] = useState(false);

  // Quem configura o aparelho para ter menos movimento vê só o primeiro aviso.
  useEffect(() => {
    if (!open || paused || prefersReducedMotion()) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % promoMessages.length),
      ROTATE_MS,
    );
    return () => window.clearInterval(id);
  }, [open, paused]);

  if (!open) return null;

  const current = promoMessages[index] ?? promoMessages[0] ?? { text: "", href: "/products" as const };

  return (
    <div
      className="relative isolate overflow-hidden bg-rubi text-primary-foreground"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span aria-hidden className="promo-sheen" />

      <div className="container-store relative flex h-9 items-center gap-3 sm:h-10">
        <span className="flex shrink-0 items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] uppercase sm:text-[11px]">
          <span aria-hidden className="promo-blink size-1.5 rounded-full bg-badge" />
          Ofertas
        </span>

        <Link
          to={current.href}
          className="min-w-0 flex-1 truncate text-center text-xs font-medium sm:text-sm"
        >
          <span key={index} className="promo-swap inline-block">
            {current.text}
          </span>
        </Link>

        <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
          {promoMessages.map((promo, i) => (
            <button
              key={promo.text}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ver a promoção: ${promo.text}`}
              aria-current={i === index}
              className={`size-1.5 rounded-full transition-colors ${
                i === index
                  ? "bg-badge"
                  : "bg-primary-foreground/45 hover:bg-primary-foreground/80"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Fechar avisos de promoção"
          className="shrink-0 rounded-sm p-1 text-primary-foreground/80 transition-colors hover:bg-primary-foreground/15 hover:text-primary-foreground"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
