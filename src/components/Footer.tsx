import { Logo } from "./Logo";
import { Information } from "./Information";
import { InstagramLink } from "./InstagramLink";
import { storeConfig } from "@/lib/site";
import facebook from "@/assets/icons/facebook.svg";
import instagram from "@/assets/icons/instagram.svg";
import twitter from "@/assets/icons/twitter.svg";

const socials = [
  { href: "https://facebook.com", icon: facebook, label: "Facebook" },
  { href: "https://instagram.com/mikaelnexmaia", icon: instagram, label: "Instagram" },
  { href: "https://twitter.com", icon: twitter, label: "Twitter" },
];

export function Footer() {
  return (
    <footer className="bg-dark-gray text-primary-foreground">
      <div className="container-store grid gap-10 pt-16 pb-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div className="max-w-xs">
          <Logo variant="white" />
          <p className="mt-6 text-sm leading-relaxed">
            Moda feminina e masculina com as tendências de agora: roupas, calçados e acessórios
            selecionados para montar looks atuais todos os dias.
          </p>
          <div className="mt-6 flex items-center gap-6">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                <img src={s.icon} alt="" className="h-6 w-auto transition-opacity hover:opacity-70" />
              </a>
            ))}
          </div>
        </div>
        <Information
          title="Informação"
          informations={[
            { text: "Sobre a Sua loja aqui", link: "#" },
            { text: "Trocas e devoluções", link: "#" },
            { text: "Guia de tamanhos", link: "#" },
            { text: "Blog de tendências", link: "#" },
            { text: "Trabalhe conosco", link: "#" },
            { text: "Meus Pedidos", link: "/pedidos" },
          ]}
        />
        <Information
          title="Categorias"
          informations={[
            { text: "Vestidos", link: "/products" },
            { text: "Camisetas", link: "/products" },
            { text: "Calças", link: "/products" },
            { text: "Jaquetas", link: "/products" },
            { text: "Tênis", link: "/products" },
            { text: "Bolsas e acessórios", link: "/products" },
          ]}
        />
        <Information
          title="Contato"
          informations={[
            { text: storeConfig.contact.address },
            { text: storeConfig.contact.phone },
            { text: storeConfig.contact.whatsapp },
            { text: storeConfig.contact.email },
          ]}
        />
      </div>
      <div className="container-store">
        <hr className="border-dark-gray-2" />
        <div className="flex flex-col items-center gap-4 py-8">
          <p className="text-center text-xs">
            © {new Date().getFullYear()} {storeConfig.name} {storeConfig.nameHighlight} · Moda feminina e masculina
          </p>
          <InstagramLink />
        </div>
      </div>
    </footer>
  );
}
