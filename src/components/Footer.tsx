
// Yasuke Group — Footer
// Design: Premium dark footer with gold accents

import {
  ArrowUpRight,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const navigationLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Investimentos", href: "#investimentos" },
  { label: "Empregos", href: "#empregos" },
  { label: "Contactos", href: "#contactos" },
];

const groupCompanies = [
  {
    name: "Dalima",
    description: "Agência de publicidade outdoor",
    href: "https://dalima.co.mz",
  },
  {
    name: "Noesis",
    description: "Data centers e infrastrutura digital",
    href: "https://noesis.co.mz",
  },
  {
    name: "Epic",
    description: "Empresa de consultoria",
    href: "https://epic.co.mz",
  },
];

export default function Footer() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <footer
      style={{ backgroundColor: "#0f0f0b" }}
      className="relative overflow-hidden"
    >
      {/* Subtle background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl opacity-[0.035]"
          style={{ backgroundColor: "#C9A96E" }}
        />

        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full blur-3xl opacity-[0.025]"
          style={{ backgroundColor: "#C9A96E" }}
        />
      </div>

      {/* Angular divider */}
      <div
        style={{
          borderTop: "1px solid rgba(201,169,110,0.15)",
        }}
        className="relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 opacity-[0.06] pointer-events-none">
          <svg
            width="200"
            height="80"
            viewBox="0 0 200 80"
            fill="none"
            aria-hidden="true"
          >
            <polygon
              points="100,5 195,75 100,55 5,75"
              stroke="#C9A96E"
              strokeWidth="1"
              fill="none"
            />
            <line
              x1="100"
              y1="5"
              x2="100"
              y2="55"
              stroke="#C9A96E"
              strokeWidth="0.8"
            />
          </svg>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container relative py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-50 h-9 flex items-center justify-center rounded-sm"
                // style={{
                //   border: "1px solid rgba(201,169,110,0.25)",
                //   backgroundColor: "rgba(201,169,110,0.04)",
                // }}
              >
                <img
                  src="/logo.png"
                  alt="Yasuke Group"
                  className="w-40 h-30 object-contain"
                />
              </div>

              {/* <span className="font-body font-medium tracking-[0.25em] uppercase text-white text-sm">
                Yasuke
              </span> */}
            </div>

            <p
              className="font-body text-white/35 leading-relaxed max-w-sm"
              style={{ fontSize: "0.85rem" }}
            >
              Grupo de empresas de capitais moçambicanos com mais de 20 anos
              de actividade nos sectores de publicidade digital, vendas online
              e distribuição de produtos.
            </p>

            {/* Gold accent */}
            <div
              className="mt-7 w-12 h-px"
              style={{ backgroundColor: "#C9A96E" }}
            />
          </div>

          {/* Navigation */}
          <div>
            <p
              className="font-body font-medium text-white tracking-[0.2em] uppercase mb-6"
              style={{ fontSize: "0.65rem" }}
            >
              Navegação
            </p>

            <nav className="flex flex-col gap-3.5">
              {navigationLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="group flex items-center gap-2 font-body text-white/35 hover:text-[#C9A96E] transition-all duration-300 text-left w-fit"
                  style={{ fontSize: "0.85rem" }}
                >
                  <span>{link.label}</span>

                  <ArrowUpRight
                    size={12}
                    className="opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300"
                  />
                </button>
              ))}
            </nav>
          </div>

          {/* Group Companies */}
          <div>
            <p
              className="font-body font-medium text-white tracking-[0.2em] uppercase mb-6"
              style={{ fontSize: "0.65rem" }}
            >
              Empresas do Grupo
            </p>

            <div className="flex flex-col gap-4">
              {groupCompanies.map((company) => (
                <a
                  key={company.name}
                  href={company.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="font-body text-white/65 group-hover:text-[#C9A96E] transition-colors duration-300"
                      style={{ fontSize: "0.85rem" }}
                    >
                      {company.name}
                    </span>

                    <ExternalLink
                      size={11}
                      className="text-white/20 group-hover:text-[#C9A96E] transition-colors duration-300"
                    />
                  </div>

                  <p
                    className="font-body text-white/25 leading-relaxed"
                    style={{ fontSize: "0.72rem" }}
                  >
                    {company.description}
                  </p>
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p
              className="font-body font-medium text-white tracking-[0.2em] uppercase mb-6"
              style={{ fontSize: "0.65rem" }}
            >
              Contactos
            </p>

            <div className="flex flex-col gap-5">
              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin
                  size={14}
                  color="#C9A96E"
                  className="mt-0.5 shrink-0"
                />

                <p
                  className="font-body text-white/35 leading-relaxed"
                  style={{ fontSize: "0.82rem" }}
                >
                  1º andar, No. 10, 1 Av. 24 de Julho, 1102
                  <br />
                  Maputo, Moçambique
                </p>
              </div>

              {/* Email */}
              <a
                href="mailto:info@yasuke.co.mz"
                className="group flex items-center gap-3 w-fit"
              >
                <Mail
                  size={14}
                  color="#C9A96E"
                  className="shrink-0"
                />

                <span
                  className="font-body text-white/35 group-hover:text-[#C9A96E] transition-colors duration-300"
                  style={{ fontSize: "0.82rem" }}
                >
                  info@yasuke.co.mz
                </span>
              </a>

              {/* Phone */}
              <a
                href="tel:+258864070001"
                className="group flex items-center gap-3 w-fit"
              >
                <Phone
                  size={14}
                  color="#C9A96E"
                  className="shrink-0"
                />

                <span
                  className="font-body text-white/35 group-hover:text-[#C9A96E] transition-colors duration-300"
                  style={{ fontSize: "0.82rem" }}
                >
                  +258 86 407 0001
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div className="container py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p
              className="font-body text-white/20 text-center md:text-left"
              style={{ fontSize: "0.72rem" }}
            >
              © {new Date().getFullYear()} Yasuke Group. Todos os direitos
              reservados.
            </p>

            {/* Location */}
            <div className="flex items-center gap-2">
              <span
                className="w-1 h-1 rounded-full"
                style={{ backgroundColor: "#C9A96E" }}
              />

              <p
                className="font-body text-white/20"
                style={{ fontSize: "0.72rem" }}
              >
                Maputo, Moçambique
              </p>
            </div>

            {/* Group Links */}
            <div className="flex items-center gap-5">
              {groupCompanies.map((company) => (
                <a
                  key={company.name}
                  href={company.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-white/20 hover:text-[#C9A96E] transition-colors duration-300"
                  style={{ fontSize: "0.72rem" }}
                >
                  {company.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

