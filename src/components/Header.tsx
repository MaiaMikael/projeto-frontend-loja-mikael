import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { Logo } from "./Logo";
import { useStore } from "@/lib/store";
import { storeConfig } from "@/lib/site";
import miniCart from "@/assets/icons/mini-cart.svg";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/categorias", label: "Categorias" },
  { to: "/pedidos", label: "Meus Pedidos" },
] as const;

// Vitrine por departamento: cada item leva a busca já filtrada.
const departments = [
  { label: "Feminino", search: { gender: "Feminino" } },
  { label: "Masculino", search: { gender: "Masculino" } },
  { label: "Roupas", search: { department: "Roupas" } },
  { label: "Calçados", search: { department: "Calçados" } },
  { label: "Acessórios", search: { department: "Acessórios" } },
  { label: "Tendências", search: { tag: "Tendência" } },
] as const;

export function Header() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, cartCount, signIn, signOut } = useStore();
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const firstName = (user?.name ?? "").split(" ")[0];

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    navigate({ to: "/products", search: { q: query.trim() || undefined } });
  };

  return (
    <header className={`nav-glass sticky top-0 z-40 border-b transition-shadow duration-300 ${scrolled ? "shadow-md" : "border-transparent"}`}>
      <div className="container-store flex items-center gap-6 py-6 lg:gap-10 lg:pt-8 lg:pb-6">
        <button
          type="button"
          className="text-dark-gray-2 lg:hidden"
          aria-label="Abrir menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
        <Logo />
        <form onSubmit={onSearch} className="hidden flex-1 lg:block" role="search">
          <div className="flex h-15 items-center rounded-lg bg-light-gray-3 px-5">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Pesquisar vestido, camiseta, tênis..."
              aria-label="Pesquisar produto"
              className="h-full flex-1 bg-transparent text-base text-dark-gray-2 outline-none placeholder:text-light-gray"
            />
            <button type="submit" aria-label="Buscar" className="text-light-gray hover:text-primary">
              <Search className="size-6" />
            </button>
          </div>
        </form>
        <div className="ml-auto flex items-center gap-8 lg:ml-0">
          {user ? (
            <div className="hidden items-center gap-3 lg:flex">
              <span className="max-w-[160px] truncate text-base text-dark-gray-2">Olá, <strong>{firstName}</strong></span>
              <button type="button" onClick={() => signOut()} className="text-sm text-dark-gray-3 underline hover:text-primary">
                Sair
              </button>
            </div>
          ) : (
            <>
              <button type="button" onClick={() => signIn()} className="hidden text-base text-dark-gray-2 underline lg:inline">
                Cadastre-se
              </button>
              <button
                type="button"
                onClick={() => signIn()}
                className="hidden h-10 w-[114px] items-center justify-center rounded-sm bg-rubi text-sm font-bold text-primary-foreground btn-wipe lg:inline-flex"
              >
                Entrar
              </button>
            </>
          )}
          <Link to="/carrinho" className="relative" aria-label={`Carrinho com ${cartCount} itens`}>
            <img src={miniCart} alt="" className="size-6" />
            {cartCount > 0 ? (
              <span className="absolute -top-2 -right-2 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            ) : null}
          </Link>
        </div>
      </div>

      <form onSubmit={onSearch} className="container-store pb-4 lg:hidden" role="search">
        <div className="flex h-12 items-center rounded-lg bg-light-gray-3 px-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pesquisar vestido, camiseta, tênis..."
            aria-label="Pesquisar produto"
            className="h-full flex-1 bg-transparent text-sm text-dark-gray-2 outline-none placeholder:text-light-gray"
          />
          <button type="submit" aria-label="Buscar" className="text-light-gray">
            <Search className="size-5" />
          </button>
        </div>
      </form>

      <nav
        className={`container-store ${menuOpen ? "block" : "hidden"} pb-4 lg:block lg:pb-6`}
        aria-label="Navegação principal"
      >
        <ul className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-8">
          {navLinks.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                onClick={() => setMenuOpen(false)}
                activeOptions={{ exact: l.to === "/", includeSearch: false }}
                className="nav-link inline-block pb-1 text-sm font-medium tracking-[0.16em] text-dark-gray-2 uppercase transition-colors hover:text-primary"
                activeProps={{ className: "is-active font-bold !text-primary" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li aria-hidden className="hidden h-4 w-px bg-light-gray-2 lg:block" />
          {departments.map((d) => (
            <li key={d.label}>
              <Link
                to="/products"
                search={d.search}
                onClick={() => setMenuOpen(false)}
                className="nav-link inline-block pb-1 text-sm font-medium tracking-[0.16em] text-dark-gray-2 uppercase transition-colors hover:text-primary"
                activeProps={{ className: "is-active font-bold !text-primary" }}
              >
                {d.label}
              </Link>
            </li>
          ))}
          <li className="flex items-center gap-4 border-t pt-4 lg:hidden">
            {user ? (
              <>
                <span className="max-w-[160px] truncate text-base text-dark-gray-2">Olá, <strong>{firstName}</strong></span>
                <button type="button" onClick={() => signOut()} className="text-sm text-dark-gray-3 underline">Sair</button>
              </>
            ) : (
              <>
                <button type="button" onClick={() => signIn()} className="inline-flex h-10 w-[114px] items-center justify-center rounded-sm bg-rubi text-sm font-bold text-primary-foreground">
                  Entrar
                </button>
                <button type="button" onClick={() => signIn()} className="text-base text-dark-gray-2 underline">Cadastre-se</button>
              </>
            )}
          </li>
        </ul>
      </nav>
      <span aria-hidden className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-rubi" style={{ transform: `scaleX(${progress})` }} />
      <span className="sr-only">{storeConfig.tagline}</span>
    </header>
  );
}
