// Yasuke Group — Hero Section
// Design: Corporate Dark Luxury | Full-screen dark hero with geometric Y symbol
import { useEffect, useRef } from "react";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll(".reveal").forEach((child, i) => {
            (child as HTMLElement).style.animationDelay = `${i * 0.15}s`;
            child.classList.add("animate-fade-up");
          });
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: "#1a1a14" }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/hero.webp')",
          opacity: 0.6,
        }}
      />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, rgba(26,26,20,0.85) 0%, rgba(26,26,20,0.4) 50%, rgba(26,26,20,0.7) 100%)",
        }}
      />

      {/* Content */}
      <div className="container relative z-10 pt-24 pb-16">
        <div className="max-w-2xl">
          <p className="section-label reveal mb-6">Grupo de Empresas Moçambicanas</p>
          <h1
            className="heading-display text-white reveal mb-6"
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 1.05 }}
          >
            Yasuke
          </h1>
          <p
            className="font-body text-white/60 reveal mb-3"
            style={{ fontSize: "0.8rem", letterSpacing: "0.12em", textTransform: "uppercase" }}
          >
            Empresas que moldam o futuro de Moçambique
          </p>
          <p className="font-body text-white/50 reveal mb-10 max-w-lg leading-relaxed" style={{ fontSize: "0.95rem" }}>
            Mais de 20 anos de actividade nos sectores de publicidade digital,
            vendas online e distribuição de produtos.
          </p>
          <div className="flex flex-wrap gap-4 reveal">
            <button
              onClick={() => document.querySelector("#sobre")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-outline-white"
            >
              Sobre Nós
            </button>
            <button
              onClick={() => document.querySelector("#investimentos")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-gold"
            >
              Investimentos
            </button>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{ background: "linear-gradient(to bottom, transparent, #1a1a14)" }}
      />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div
          className="w-px h-12"
          style={{ background: "linear-gradient(to bottom, transparent, #C9A96E)" }}
        />
        <span className="font-body text-white" style={{ fontSize: "0.6rem", letterSpacing: "0.2em" }}>
          SCROLL
        </span>
      </div>
    </section>
  );
}
