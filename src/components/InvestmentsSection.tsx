// Yasuke Group — Portfolio / Companies Section
// Design: Corporate Dark Luxury | Minimal Institutional Portfolio
// Companies: Dalima, Noesis, Epic

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Globe2,
  MapPin,
  Target,
  Users,
  Zap,
} from "lucide-react";

type Company = {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  vision: string;
  location: string;
  website: string;
  websiteLabel: string;
  stats: {
    value: string;
    label: string;
  }[];
  highlights: {
    icon: typeof Target;
    title: string;
    description: string;
  }[];
};

const companies: Company[] = [
  {
    id: "01",
    name: "DALIMA",
    category: "Agência de publicidade outdoor",
    shortDescription:
      "Liderança em comunicação urbana e media digital.",
    description:
      "A DALIMA é uma empresa de comunicação urbana e media digital especializada no desenvolvimento e gestão de plataformas de publicidade outdoor.",
    vision:
      "Ser uma referência em publicidade exterior digital na África Austral, reconhecida pela inovação, qualidade dos seus activos e impacto para as marcas.",
    location: "Maputo & Matola, Moçambique",
    website: "https://dalima.co.mz",
    websiteLabel: "dalima.co.mz",
    stats: [
      { value: "17+", label: "Anos" },
      { value: "47", label: "Painéis" },
      { value: "25", label: "Digitais" },
      { value: "22", label: "Estáticos" },
    ],
    highlights: [
      {
        icon: Target,
        title: "Impacto",
        description:
          "Presença estratégica nos principais eixos urbanos de Maputo e Matola.",
      },
      {
        icon: Zap,
        title: "Inovação",
        description:
          "Tecnologia digital e soluções modernas de comunicação exterior.",
      },
      {
        icon: Globe2,
        title: "Escala",
        description:
          "Rede integrada de suportes digitais e físicos para marcas nacionais e internacionais.",
      },
    ],
  },

  {
    id: "02",
    name: "NOESIS",
    category: "Infrastrutura digital",
    shortDescription:
      "Transformando energia em inteligência.",
    description:
      "A NOESIS é uma plataforma estratégica de infraestrutura digital, construída em Moçambique para apoiar o desenvolvimento da capacidade computacional e tecnológica do continente africano.",
    vision:
      "Construir uma infraestrutura digital de escala continental, transformando energia em capacidade computacional, soberania digital e valor económico duradouro.",
    location: "Maputo, Moçambique",
    website: "https://noesis.co.mz",
    websiteLabel: "noesis.co.mz",
    stats: [
      { value: "5 MW", label: "Projecto piloto" },
      { value: "500 MW", label: "Visão futura" },
      { value: "L4", label: "Compute & AI" },
      { value: "L3", label: "Infraestrutura" },
    ],
    highlights: [
      {
        icon: Zap,
        title: "Energia",
        description:
          "Estruturas de energia de longo prazo como base para infraestrutura digital.",
      },
      {
        icon: Globe2,
        title: "Infraestrutura",
        description:
          "Data centres, conectividade e capacidade computacional de escala.",
      },
      {
        icon: Target,
        title: "Visão",
        description:
          "Uma plataforma orientada para criar valor digital em Moçambique e África.",
      },
    ],
  },

  {
    id: "03",
    name: "EPIC",
    category: "Empresa de consultoria",
    shortDescription:
      "Pessoas, estratégia e crescimento.",
    description:
      "A EPIC é uma empresa do portfólio Yasuke dedicada ao desenvolvimento de pessoas, organizações e capacidades que contribuem para o crescimento empresarial.",
    vision:
      "Construir uma plataforma de referência para desenvolvimento de talento, capacidades organizacionais e crescimento empresarial em Moçambique.",
    location: "Maputo, Moçambique",
    website: "https://epic.co.mz",
    websiteLabel: "epic.co.mz",
    stats: [
      { value: "01", label: "Plataforma" },
      { value: "360°", label: "Abordagem" },
      { value: "MOZ", label: "Foco local" },
      { value: "∞", label: "Potencial" },
    ],
    highlights: [
      {
        icon: Target,
        title: "Estratégia",
        description:
          "Soluções orientadas para os desafios reais das organizações.",
      },
      {
        icon: Users,
        title: "Pessoas",
        description:
          "Desenvolvimento de talento, equipas e capacidades empresariais.",
      },
      {
        icon: Globe2,
        title: "Crescimento",
        description:
          "Conexão entre pessoas, competências e oportunidades.",
      },
    ],
  },
];

export default function InvestmentsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCompany, setActiveCompany] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;

    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const company = companies[activeCompany];

  return (
    <section
      id="investimentos"
      ref={sectionRef}
      className="relative overflow-hidden py-20 sm:py-24 lg:py-32"
      style={{
        backgroundColor: "#f5f5f0",
      }}
    >
      <div className="container relative z-10">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div
          className={`max-w-3xl mb-12 lg:mb-16 ${
            visible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          <p
            className="section-label mb-4"
            style={{ color: "#C9A96E" }}
          >
            O nosso portfólio
          </p>

          <h2
            className="heading-display"
            style={{
              color: "#1a1a14",
              fontSize: "clamp(2.2rem, 5vw, 4rem)",
              lineHeight: 1.05,
            }}
          >
            Empresas que
            <br />
            <span style={{ color: "#C9A96E" }}>
              criam valor.
            </span>
          </h2>

          <p
            className="font-body mt-5 max-w-2xl leading-relaxed"
            style={{
              color: "rgba(26,26,20,0.5)",
              fontSize: "0.95rem",
            }}
          >
            O Grupo Yasuke desenvolve e apoia empresas em sectores
            estratégicos, combinando visão empresarial, conhecimento local
            e capacidade de execução.
          </p>
        </div>

        {/* =====================================================
            COMPANY NAVIGATION
        ===================================================== */}

        <div
          className={`mb-12 ${
            visible ? "animate-fade-up delay-100" : "opacity-0"
          }`}
        >
          <div
            className="grid grid-cols-1 sm:grid-cols-3"
            style={{
              borderTop: "1px solid rgba(26,26,20,0.12)",
              borderBottom: "1px solid rgba(26,26,20,0.12)",
            }}
          >
            {companies.map((item, index) => {
              const isActive = index === activeCompany;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveCompany(index)}
                  className="relative text-left px-5 py-5 sm:px-6 sm:py-6 transition-all duration-300"
                  style={{
                    backgroundColor: isActive
                      ? "rgba(201,169,110,0.08)"
                      : "transparent",
                    borderRight:
                      index < companies.length - 1
                        ? "1px solid rgba(26,26,20,0.08)"
                        : "none",
                  }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{
                      backgroundColor: isActive
                        ? "#C9A96E"
                        : "transparent",
                    }}
                  />

                  <div className="flex items-center justify-between">
                    <span
                      className="font-body"
                      style={{
                        fontSize: "0.6rem",
                        letterSpacing: "0.18em",
                        color: isActive
                          ? "#C9A96E"
                          : "rgba(26,26,20,0.3)",
                      }}
                    >
                      {item.id}
                    </span>

                    <ArrowUpRight
                      size={15}
                      style={{
                        color: isActive
                          ? "#C9A96E"
                          : "rgba(26,26,20,0.25)",
                      }}
                    />
                  </div>

                  <h3
                    className="mt-4 font-body font-medium"
                    style={{
                      fontSize: "0.85rem",
                      letterSpacing: "0.18em",
                      color: isActive
                        ? "#1a1a14"
                        : "rgba(26,26,20,0.45)",
                    }}
                  >
                    {item.name}
                  </h3>

                  <p
                    className="mt-2 font-body"
                    style={{
                      fontSize: "0.7rem",
                      color: isActive
                        ? "rgba(26,26,20,0.5)"
                        : "rgba(26,26,20,0.28)",
                    }}
                  >
                    {item.category}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* =====================================================
            COMPANY CONTENT
        ===================================================== */}

        <div
          key={company.id}
          className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start animate-fade-up"
        >

          {/* LEFT — COMPANY INFORMATION */}

          <div className="lg:col-span-7">

            <div className="flex items-center gap-4 mb-6">
              <span
                className="font-body font-medium"
                style={{
                  fontSize: "0.6rem",
                  letterSpacing: "0.2em",
                  color: "#C9A96E",
                }}
              >
                {company.id}
              </span>

              <div
                className="h-px flex-1"
                style={{
                  backgroundColor:
                    "rgba(26,26,20,0.1)",
                }}
              />

              <span
                className="font-body uppercase"
                style={{
                  fontSize: "0.58rem",
                  letterSpacing: "0.12em",
                  color: "rgba(26,26,20,0.35)",
                }}
              >
                {company.category}
              </span>
            </div>

            <h3
              className="heading-display"
              style={{
                color: "#1a1a14",
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                letterSpacing: "0.08em",
              }}
            >
              {company.name}
            </h3>

            <p
              className="mt-4 font-body"
              style={{
                color: "#1a1a14",
                fontSize: "1.05rem",
                lineHeight: 1.6,
              }}
            >
              {company.shortDescription}
            </p>

            <p
              className="mt-6 max-w-2xl font-body leading-relaxed"
              style={{
                color: "rgba(26,26,20,0.55)",
                fontSize: "0.92rem",
              }}
            >
              {company.description}
            </p>

            {/* Vision */}

            <div
              className="mt-8 pl-5"
              style={{
                borderLeft:
                  "1px solid rgba(201,169,110,0.7)",
              }}
            >
              <p
                className="font-body uppercase mb-2"
                style={{
                  color: "#C9A96E",
                  fontSize: "0.58rem",
                  letterSpacing: "0.2em",
                }}
              >
                Visão
              </p>

              <p
                className="font-body leading-relaxed"
                style={{
                  color: "rgba(26,26,20,0.5)",
                  fontSize: "0.82rem",
                }}
              >
                {company.vision}
              </p>
            </div>

            {/* CTA */}

            <div className="flex flex-wrap items-center gap-5 mt-8">
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-dark inline-flex items-center gap-3"
              >
                Visitar {company.name}

                <ExternalLink
                  size={14}
                  strokeWidth={1.5}
                />
              </a>

              <div className="flex items-center gap-2">
                <MapPin
                  size={13}
                  color="#C9A96E"
                />

                <span
                  className="font-body"
                  style={{
                    fontSize: "0.7rem",
                    color: "rgba(26,26,20,0.4)",
                  }}
                >
                  {company.location}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT — COMPANY CARD */}

          <div className="lg:col-span-5">
            <div
              className="relative overflow-hidden"
              style={{
                backgroundColor: "#1a1a14",
              }}
            >
              {/* Minimal decorative line */}

              <div
                className="absolute top-0 left-0 w-full h-px"
                style={{
                  backgroundColor:
                    "rgba(201,169,110,0.5)",
                }}
              />

              <div className="p-7 sm:p-8 lg:p-10">

                <div className="flex items-center justify-between">
                  <span
                    className="font-body uppercase"
                    style={{
                      color: "#C9A96E",
                      fontSize: "0.58rem",
                      letterSpacing: "0.18em",
                    }}
                  >
                    Yasuke Group
                  </span>

                  <span
                    className="font-body"
                    style={{
                      color: "rgba(255,255,255,0.25)",
                      fontSize: "0.58rem",
                    }}
                  >
                    {company.id}
                  </span>
                </div>

                <div className="py-20 sm:py-24 text-center">
                  <h4
                    className="font-display font-light text-white"
                    style={{
                      fontSize:
                        "clamp(2rem, 6vw, 3.5rem)",
                      letterSpacing: "0.18em",
                    }}
                  >
                    {company.name}
                  </h4>

                  <div
                    className="mx-auto my-5 h-px w-10"
                    style={{
                      backgroundColor: "#C9A96E",
                    }}
                  />

                  <p
                    className="font-body uppercase text-white/35"
                    style={{
                      fontSize: "0.55rem",
                      letterSpacing: "0.25em",
                    }}
                  >
                    {company.category}
                  </p>
                </div>

                {/* Stats */}

                <div
                  className="grid grid-cols-2 gap-x-6 gap-y-6 pt-6"
                  style={{
                    borderTop:
                      "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  {company.stats.map((stat) => (
                    <div key={stat.label}>
                      <p
                        className="font-display text-white"
                        style={{
                          fontSize: "1.3rem",
                        }}
                      >
                        {stat.value}
                      </p>

                      <p
                        className="mt-1 font-body uppercase text-white/30"
                        style={{
                          fontSize: "0.5rem",
                          letterSpacing: "0.12em",
                        }}
                      >
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            HIGHLIGHTS
        ===================================================== */}

        <div
          className={`grid gap-0 mt-16 lg:mt-20 md:grid-cols-3 ${
            visible
              ? "animate-fade-up delay-200"
              : "opacity-0"
          }`}
        >
          {company.highlights.map(
            (highlight, index) => {
              const Icon = highlight.icon;

              return (
                <div
                  key={highlight.title}
                  className="py-7 md:px-7 md:py-5"
                  style={{
                    borderTop:
                      "1px solid rgba(26,26,20,0.1)",
                    borderRight:
                      index < 2
                        ? "1px solid rgba(26,26,20,0.1)"
                        : "none",
                  }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Icon
                      size={16}
                      color="#C9A96E"
                      strokeWidth={1.5}
                    />

                    <h4
                      className="font-body font-medium uppercase"
                      style={{
                        color: "#1a1a14",
                        fontSize: "0.65rem",
                        letterSpacing: "0.15em",
                      }}
                    >
                      {highlight.title}
                    </h4>
                  </div>

                  <p
                    className="font-body leading-relaxed"
                    style={{
                      color:
                        "rgba(26,26,20,0.45)",
                      fontSize: "0.78rem",
                    }}
                  >
                    {highlight.description}
                  </p>
                </div>
              );
            }
          )}
        </div>

        {/* =====================================================
            FOOTER
        ===================================================== */}

        <div
          className={`mt-16 pt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${
            visible
              ? "animate-fade-up delay-300"
              : "opacity-0"
          }`}
          style={{
            borderTop:
              "1px solid rgba(26,26,20,0.1)",
          }}
        >
          <p
            className="font-body"
            style={{
              fontSize: "0.72rem",
              color: "rgba(26,26,20,0.35)",
            }}
          >
            Um portfólio construído para criar
            valor sustentável.
          </p>

          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body transition-colors hover:text-[#C9A96E]"
            style={{
              fontSize: "0.7rem",
              color: "rgba(26,26,20,0.4)",
            }}
          >
            {company.websiteLabel}
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}