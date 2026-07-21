// Yasuke Group — Stats/Numbers Section
// Design: Dark bg with gold numbers
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "20+", label: "Anos de Experiência", desc: "Décadas de presença activa no mercado moçambicano" },
  { value: "5", label: "Empresas do Grupo", desc: "Portfólio diversificado em sectores estratégicos" },
  { value: "100+", label: "Parceiros Comerciais", desc: "Rede sólida de parceiros nacionais e internacionais" },
  { value: "MZ", label: "Foco em Moçambique", desc: "Capitais e liderança 100% moçambicana" },
];

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="py-20"
      style={{ backgroundColor: "#111108", borderTop: "1px solid rgba(201,169,110,0.1)" }}
    >
      <div className="container" ref={sectionRef}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center lg:text-left lg:border-l first:border-l-0 pl-0 lg:pl-8 ${visible ? "animate-fade-up" : "opacity-0"}`}
              style={{
                borderColor: "rgba(201,169,110,0.12)",
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <p
                className="font-display text-[#C9A96E] font-light mb-2"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "0.05em" }}
              >
                {stat.value}
              </p>
              <p
                className="font-body text-white font-medium mb-2 tracking-wider uppercase"
                style={{ fontSize: "0.65rem", letterSpacing: "0.15em" }}
              >
                {stat.label}
              </p>
              <p className="font-body text-white/35 leading-relaxed" style={{ fontSize: "0.8rem" }}>
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
