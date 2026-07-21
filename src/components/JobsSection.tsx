// Yasuke Group — Jobs Section
// Design: Corporate Noir Luxury | Dark-ink editorial job listings on off-white
import { useEffect, useRef, useState } from "react";
import { MapPin, Clock } from "lucide-react";

const jobs = [
  {
    id: "01",
    title: "Gestor de Marketing Digital",
    company: "DALIMA",
    location: "Maputo, Moçambique",
    type: "Tempo Inteiro",
    description: "Procuramos um profissional criativo e estratégico para liderar as nossas campanhas digitais e gestão de redes sociais.",
  },
  {
    id: "02",
    title: "Especialista em E-Commerce",
    company: "ULTRA",
    location: "Maputo, Moçambique",
    type: "Tempo Inteiro",
    description: "Responsável pela gestão e optimização da plataforma de vendas online, análise de dados e melhoria da experiência do utilizador.",
  },
  {
    id: "03",
    title: "Consultor de Negócios",
    company: "RULE",
    location: "Maputo, Moçambique",
    type: "Tempo Inteiro",
    description: "Apoio a empresas clientes no desenvolvimento de estratégias de negócio, análise de mercado e implementação de soluções.",
  },
  {
    id: "04",
    title: "Técnico de Distribuição",
    company: "WELL SERVICE",
    location: "Maputo, Moçambique",
    type: "Tempo Inteiro",
    description: "Gestão da cadeia de distribuição de produtos de saúde e bem-estar, coordenação com farmácias e revendedores.",
  },
];

export default function JobsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="empregos"
      ref={sectionRef}
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ backgroundColor: "#f0efe9" }}
    >
      {/* Angular Yasuke mark — bottom left */}
      <div className="absolute bottom-8 left-8 opacity-[0.05] pointer-events-none">
        <svg width="120" height="120" viewBox="0 0 40 40" fill="none">
          <polygon points="20,2 38,38 20,28 2,38" stroke="#1a1a14" strokeWidth="1" fill="none" />
          <line x1="20" y1="2" x2="20" y2="28" stroke="#1a1a14" strokeWidth="0.8" />
        </svg>
      </div>

      <div className="container relative z-10">
        {/* Header */}
        <div className={`mb-16 ${visible ? "animate-fade-up" : "opacity-0"}`}>
          <p className="section-label mb-3" style={{ color: "#C9A96E" }}>Oportunidades</p>
          <h2
            className="heading-display"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "#1a1a14" }}
          >
            Empregos
          </h2>
          <p className="font-body mt-4 max-w-xl leading-relaxed" style={{ color: "rgba(26,26,20,0.5)", fontSize: "0.93rem" }}>
            Junte-se a uma das empresas do Grupo Yasuke e faça parte da transformação de Moçambique.
          </p>
        </div>

        {/* Job listings — editorial list style */}
        <div className={`${visible ? "animate-fade-up delay-100" : "opacity-0"}`}>
          {jobs.map((job, i) => (
            <div
              key={job.id}
              className="group relative py-8 transition-all duration-300"
              style={{
                borderTop: i === 0 ? "1px solid rgba(26,26,20,0.12)" : "none",
                borderBottom: "1px solid rgba(26,26,20,0.12)",
              }}
            >
              {/* Gold hover accent */}
              <div
                className="absolute left-0 top-0 bottom-0 w-px transition-all duration-300 opacity-0 group-hover:opacity-100"
                style={{ backgroundColor: "#C9A96E" }}
              />

              <div className="grid md:grid-cols-12 gap-6 items-start pl-0 group-hover:pl-4 transition-all duration-300">
                {/* Number */}
                <div className="md:col-span-1">
                  <span
                    className="font-body"
                    style={{ fontSize: "0.65rem", letterSpacing: "0.15em", color: "#C9A96E" }}
                  >
                    {job.id}
                  </span>
                </div>

                {/* Company badge */}
                <div className="md:col-span-2">
                  <span
                    className="font-body font-medium uppercase"
                    style={{
                      fontSize: "0.6rem",
                      letterSpacing: "0.18em",
                      color: "rgba(26,26,20,0.4)",
                    }}
                  >
                    {job.company}
                  </span>
                </div>

                {/* Title + description */}
                <div className="md:col-span-6">
                  <h3
                    className="font-display mb-2 group-hover:text-[#1a1a14] transition-colors"
                    style={{ fontSize: "1.35rem", color: "#1a1a14", fontWeight: 400, letterSpacing: "0.02em" }}
                  >
                    {job.title}
                  </h3>
                  <p className="font-body leading-relaxed" style={{ color: "rgba(26,26,20,0.5)", fontSize: "0.85rem" }}>
                    {job.description}
                  </p>
                </div>

                {/* Meta */}
                <div className="md:col-span-3 flex flex-col gap-2 md:items-end">
                  <span className="flex items-center gap-1.5 font-body" style={{ color: "rgba(26,26,20,0.35)", fontSize: "0.72rem" }}>
                    <MapPin size={10} />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1.5 font-body" style={{ color: "rgba(26,26,20,0.35)", fontSize: "0.72rem" }}>
                    <Clock size={10} />
                    {job.type}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`mt-12 ${visible ? "animate-fade-up delay-300" : "opacity-0"}`}>
          <button className="btn-outline-dark">
            Ver Todas as Vagas
          </button>
        </div>
      </div>
    </section>
  );
}
