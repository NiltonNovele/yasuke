
// Yasuke Group — Navbar Component
// Design: Corporate Dark Luxury | Premium institutional navigation
// Gold accent: #C9A96E

import { useEffect, useState } from "react";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { label: "Início", href: "#inicio" },
    { label: "Sobre Nós", href: "#sobre" },
    { label: "Empresas", href: "#investimentos" },
    { label: "Contactos", href: "#contactos" },
    { label: "Carreiras", href: "#empregos" },
  ];

  const scrollTo = (id: string) => {
    const element = document.querySelector(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMobileOpen(false);
  };

  const handleLogoClick = () => {
    scrollTo("#inicio");
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled
          ? "rgba(15,15,11,0.97)"
          : "rgba(15,15,11,0.78)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: scrolled
          ? "1px solid rgba(201,169,110,0.14)"
          : "1px solid rgba(255,255,255,0.04)",
        boxShadow: scrolled
          ? "0 10px 40px rgba(0,0,0,0.18)"
          : "none",
      }}
    >
      <div className="container">
        <div
          className="flex items-center justify-between transition-all duration-300"
          style={{
            height: scrolled ? "4.25rem" : "4.75rem",
          }}
        >
          {/* Logo */}
          <button
            onClick={handleLogoClick}
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Voltar ao início"
          >
            {/* Logo symbol */}
            <div
              // className="relative flex items-center justify-center"
              // style={{
              //   width: "2rem",
              //   height: "2rem",
              // }}
            >
              <div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  boxShadow: "0 0 25px rgba(201,169,110,0.22)",
                }}
              />

              <img
                src="/logo.png"
                alt="Yasuke Group"
                className="relative w-20 h-20 object-contain transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Wordmark */}
            <div className="flex flex-col items-start">
              {/* <span
                className="text-white font-body font-medium uppercase leading-none"
                style={{
                  fontSize: "0.78rem",
                  letterSpacing: "0.28em",
                }}
              >
                Yasuke
              </span> */}

              {/* <span
                className="text-white/30 font-body uppercase leading-none mt-1"
                style={{
                  fontSize: "0.42rem",
                  letterSpacing: "0.3em",
                }}
              >
                Group
              </span> */}
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center"
            aria-label="Navegação principal"
          >
            <div className="flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="group relative font-body font-medium text-white/55 hover:text-white transition-colors duration-300 whitespace-nowrap py-2"
                  style={{
                    fontSize: "0.64rem",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                  }}
                >
                  {link.label}

                  {/* Gold hover line */}
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                    style={{
                      backgroundColor: "#C9A96E",
                    }}
                  />
                </button>
              ))}
            </div>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Phone */}
            <a
              href="tel:+258864070001"
              className="group flex items-center gap-2.5 text-white/45 hover:text-[#C9A96E] transition-colors duration-300"
              aria-label="Ligar para Yasuke Group"
            >
              <Phone
                size={12}
                strokeWidth={1.5}
                className="text-[#C9A96E]"
              />

              <span
                className="font-body whitespace-nowrap"
                style={{
                  fontSize: "0.64rem",
                  letterSpacing: "0.08em",
                }}
              >
                +258 86 407 0001
              </span>
            </a>

            {/* Contact CTA */}
            <button
              onClick={() => scrollTo("#contactos")}
              className="group flex items-center gap-2 btn-gold whitespace-nowrap"
              style={{
                fontSize: "0.62rem",
                letterSpacing: "0.12em",
                padding: "0.65rem 1.1rem",
              }}
            >
              Contacte-nos

              <ArrowUpRight
                size={13}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden flex items-center justify-center text-white/80 hover:text-[#C9A96E] transition-colors"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={
              mobileOpen
                ? "Fechar menu de navegação"
                : "Abrir menu de navegação"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? (
              <X size={21} strokeWidth={1.5} />
            ) : (
              <Menu size={21} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          mobileOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
        style={{
          backgroundColor: "rgba(15,15,11,0.98)",
          borderTop: mobileOpen
            ? "1px solid rgba(201,169,110,0.12)"
            : "1px solid transparent",
        }}
      >
        <div className="container py-7">
          <nav
            className="flex flex-col"
            aria-label="Navegação mobile"
          >
            {navLinks.map((link, index) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="group flex items-center justify-between text-left py-4 border-b transition-colors duration-300"
                style={{
                  borderColor: "rgba(255,255,255,0.06)",
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <span
                  className="font-body font-medium text-white/65 group-hover:text-[#C9A96E] transition-colors"
                  style={{
                    fontSize: "0.7rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                  }}
                >
                  {link.label}
                </span>

                <ArrowUpRight
                  size={14}
                  strokeWidth={1.5}
                  className="text-white/20 group-hover:text-[#C9A96E] transition-colors"
                />
              </button>
            ))}

            {/* Mobile contact area */}
            <div className="pt-7 flex flex-col gap-5">
              <a
                href="tel:+258864070001"
                className="flex items-center gap-3 text-white/45 hover:text-[#C9A96E] transition-colors"
              >
                <Phone
                  size={13}
                  strokeWidth={1.5}
                  className="text-[#C9A96E]"
                />

                <span
                  className="font-body"
                  style={{
                    fontSize: "0.7rem",
                    letterSpacing: "0.08em",
                  }}
                >
                  +258 86 407 0001
                </span>
              </a>

              <button
                onClick={() => scrollTo("#contactos")}
                className="btn-gold flex items-center justify-center gap-2 w-full"
                style={{
                  fontSize: "0.65rem",
                  letterSpacing: "0.14em",
                }}
              >
                Contacte-nos
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}