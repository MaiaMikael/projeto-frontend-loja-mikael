import { useEffect, type ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";
import { Header } from "./Header";
import { PromoBar } from "./PromoBar";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  // Scroll reveal: elementos com .reveal sobem e aparecem ao entrar na tela.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal:not(.in)");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
    return () => io.disconnect();
  }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <PromoBar />
      <Header />
      <main className="flex-1 bg-surface">{children}</main>
      <Footer />
    </div>
  );
}
