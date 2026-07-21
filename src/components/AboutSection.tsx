// Yasuke Group — About Section
// Design: Minimal Corporate Luxury | Institutional Group Profile

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Lightbulb,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

const pillars = [
  {
    id: "lideranca",
    label: "Liderança",
    icon: TrendingUp,
    description:
      "Construímos empresas com ambição de liderança, elevando continuamente os padrões de qualidade e desempenho.",
  },
  {
    id: "integridade",
    label: "Integridade",
    icon: CheckCircle2,
    description:
      "Actuamos com transparência, responsabilidade e respeito, construindo relações duradouras com clientes, parceiros e equipas.",
  },
  {
    id: "inovacao",
    label: "Inovação",
    icon: Lightbulb,
    description:
      "Adoptamos tecnologia, criatividade e novas formas de pensar para identificar oportunidades e criar valor sustentável.",
  },
  {
    id: "foco",
    label: "Foco",
    icon: Target,
    description:
      "Mantemos uma visão clara sobre o que importa: crescimento sustentável, execução disciplinada e criação de valor a longo prazo.",
  },
  {
    id: "equipa",
    label: "Pessoas",
    icon: Users,
    description:
      "Acreditamos que empresas fortes são construídas por pessoas capazes, comprometidas e alinhadas em torno de uma visão comum.",
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activePillar, setActivePillar] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePillar((current) => (current + 1) % pillars.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const active = pillars[activePillar];
  const ActiveIcon = active.icon;

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="relative overflow-hidden py-20 sm:py-24 lg:py-32"
      style={{ backgroundColor: "#1a1a14" }}
    >
      {/* Minimal background geometry */}
      <div className="pointer-events-none absolute right-[-180px] top-[-150px] opacity-[0.035]">
        <svg
          width="520"
          height="520"
          viewBox="0 0 500 500"
          fill="none"
          aria-hidden="true"
        >
          <polygon
            points="250,20 480,460 250,330 20,460"
            stroke="#C9A96E"
            strokeWidth="1"
          />
          <polygon
            points="250,80 420,420 250,300 80,420"
            stroke="#C9A96E"
            strokeWidth="0.6"
          />
          <line
            x1="250"
            y1="20"
            x2="250"
            y2="330"
            stroke="#C9A96E"
            strokeWidth="0.7"
          />
        </svg>
      </div>

      <div className="container relative z-10">
        {/* =========================================================
            INTRO
        ========================================================= */}

        <div
          className={`grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24 ${
            visible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          {/* Main text */}

          <div>
            <div className="mb-5 flex items-center gap-4">
              <span
                className="font-body font-medium uppercase"
                style={{
                  color: "#C9A96E",
                  fontSize: "0.62rem",
                  letterSpacing: "0.25em",
                }}
              >
                O Grupo Yasuke
              </span>

              <div
                className="h-px w-10"
                style={{
                  backgroundColor: "#C9A96E",
                  opacity: 0.7,
                }}
              />
            </div>

            <h2
              className="heading-display max-w-3xl text-white"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 5rem)",
                lineHeight: "1",
              }}
            >
              Construímos empresas.
              <br />
              <span className="text-[#C9A96E]">
                Criamos valor.
              </span>
            </h2>

            <div
              className="mt-8 max-w-2xl space-y-5 font-body leading-relaxed text-white/55"
              style={{ fontSize: "0.95rem" }}
            >
              <p>
                <strong className="font-medium text-white">
                  A Yasuke é um grupo empresarial de capitais moçambicanos,
                </strong>{" "}
                com mais de duas décadas de actividade e uma visão orientada
                para a construção de negócios relevantes, competitivos e
                sustentáveis.
              </p>

              <p>
                Desenvolvemos e apoiamos empresas em sectores estratégicos,
                combinando conhecimento local, visão empresarial e capacidade
                de execução para transformar oportunidades em negócios com
                impacto.
              </p>

              <p>
                O nosso portfólio reúne{" "}
                <strong className="text-white">Dalima</strong>,{" "}
                <strong className="text-white">Noesis</strong> e{" "}
                <strong className="text-white">Epic Consult</strong>.
                Empresas distintas, unidas por uma mesma visão de longo prazo:
                criar valor duradouro para clientes, parceiros e colaboradores.
              </p>
            </div>

            <a
              href="#investimentos"
              className="group mt-8 inline-flex items-center gap-3 font-body text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:text-[#C9A96E]"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#investimentos")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Conheça as nossas empresas

              <span
                className="transition-transform duration-300 group-hover:translate-x-1"
                style={{ color: "#C9A96E" }}
              >
                →
              </span>
            </a>
          </div>

          {/* Simple group statement */}

          <div className="flex items-end lg:pb-2">
            <div
              className="w-full border-l pl-6 sm:pl-8"
              style={{
                borderColor: "rgba(201,169,110,0.35)",
              }}
            >
              <p
                className="font-display font-light leading-relaxed text-white/80"
                style={{
                  fontSize: "clamp(1.3rem, 2.2vw, 2rem)",
                }}
              >
                Uma plataforma empresarial
                <br />
                <span className="text-[#C9A96E]">
                  construída para o longo prazo.
                </span>
              </p>

              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
                <div>
                  <p className="font-display text-2xl font-light text-[#C9A96E]">
                    20+
                  </p>
                  <p
                    className="mt-1 font-body uppercase text-white/30"
                    style={{
                      fontSize: "0.55rem",
                      letterSpacing: "0.15em",
                    }}
                  >
                    Anos de actividade
                  </p>
                </div>

                <div>
                  <p className="font-display text-2xl font-light text-[#C9A96E]">
                    03
                  </p>
                  <p
                    className="mt-1 font-body uppercase text-white/30"
                    style={{
                      fontSize: "0.55rem",
                      letterSpacing: "0.15em",
                    }}
                  >
                    Empresas
                  </p>
                </div>

                <div>
                  <p className="font-display text-2xl font-light text-[#C9A96E]">
                    MZ
                  </p>
                  <p
                    className="mt-1 font-body uppercase text-white/30"
                    style={{
                      fontSize: "0.55rem",
                      letterSpacing: "0.15em",
                    }}
                  >
                    Moçambique
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================
            VALUES
        ========================================================= */}

        <div
          className={`mt-24 border-t pt-16 sm:mt-28 lg:mt-32 ${
            visible ? "animate-fade-up delay-200" : "opacity-0"
          }`}
          style={{
            borderColor: "rgba(255,255,255,0.08)",
          }}
        >
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            {/* Section heading */}

            <div>
              <p className="section-label mb-4">
                A nossa forma de actuar
              </p>

              <h3
                className="heading-display text-white"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3.5rem)",
                  lineHeight: "1.05",
                }}
              >
                O que nos
                <br />
                <span className="text-[#C9A96E]">
                  define.
                </span>
              </h3>

              <p
                className="mt-5 max-w-md font-body leading-relaxed text-white/40"
                style={{ fontSize: "0.88rem" }}
              >
                Princípios simples que orientam a forma como construímos
                negócios, tomamos decisões e trabalhamos com os nossos
                parceiros.
              </p>
            </div>

            {/* Values */}

            <div>
              {/* Active value */}

              <div className="min-h-[220px]">
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: "#C9A96E",
                    }}
                  >
                    <ActiveIcon
                      size={19}
                      color="#1a1a14"
                      strokeWidth={1.5}
                    />
                  </div>

                  <span
                    className="font-body"
                    style={{
                      color: "rgba(201,169,110,0.5)",
                      fontSize: "0.58rem",
                      letterSpacing: "0.2em",
                    }}
                  >
                    0{activePillar + 1} / 05
                  </span>
                </div>

                <h4
                  className="mt-8 font-display text-white"
                  style={{
                    fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                  }}
                >
                  {active.label}
                </h4>

                <p
                  className="mt-3 max-w-xl font-body leading-relaxed text-white/45"
                  style={{
                    fontSize: "0.88rem",
                  }}
                >
                  {active.description}
                </p>
              </div>

              {/* Minimal navigation */}

              <div
                className="grid grid-cols-2 border-t sm:grid-cols-5"
                style={{
                  borderColor: "rgba(255,255,255,0.08)",
                }}
              >
                {pillars.map((pillar, index) => {
                  const Icon = pillar.icon;
                  const isActive = index === activePillar;

                  return (
                    <button
                      key={pillar.id}
                      onClick={() => setActivePillar(index)}
                      className="flex items-center gap-2 py-4 text-left transition-colors duration-300 sm:justify-center"
                      style={{
                        borderBottom: isActive
                          ? "1px solid #C9A96E"
                          : "1px solid transparent",
                      }}
                    >
                      <Icon
                        size={13}
                        color={
                          isActive
                            ? "#C9A96E"
                            : "rgba(255,255,255,0.25)"
                        }
                      />

                      <span
                        className="font-body uppercase"
                        style={{
                          fontSize: "0.55rem",
                          letterSpacing: "0.1em",
                          color: isActive
                            ? "#C9A96E"
                            : "rgba(255,255,255,0.35)",
                        }}
                      >
                        {pillar.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================
            FINAL STATEMENT
        ========================================================= */}

        <div
          className={`mt-20 border-t pt-14 text-center sm:mt-24 lg:mt-28 ${
            visible ? "animate-fade-up delay-300" : "opacity-0"
          }`}
          style={{
            borderColor: "rgba(255,255,255,0.08)",
          }}
        >
          <p
            className="font-body uppercase text-[#C9A96E]"
            style={{
              fontSize: "0.58rem",
              letterSpacing: "0.3em",
            }}
          >
            A nossa visão
          </p>

          <h3
            className="heading-display mx-auto mt-5 max-w-3xl text-white"
            style={{
              fontSize: "clamp(1.7rem, 4vw, 3.2rem)",
              lineHeight: "1.15",
            }}
          >
            Construir negócios relevantes hoje,
            <br className="hidden sm:block" />
            <span className="text-white/35">
              {" "}para criar valor que permanece amanhã.
            </span>
          </h3>
        </div>
      </div>
    </section>
  );
}