// Yasuke Group — Contact Section
// Design: Premium dark contact section with gold accents

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { toast } from "sonner";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const contactInfo = [
  {
    icon: MapPin,
    label: "Endereço",
    value: "Av. 25 de Setembro, 2400 RC drt",
    detail: "Maputo, Moçambique",
    href: "https://www.google.com/maps/search/?api=1&query=Av.+25+de+Setembro+2400+Maputo+Mozambique",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@yasuke.co.mz",
    detail: "Responderemos brevemente",
    href: "mailto:info@yasuke.co.mz",
    external: false,
  },
  {
    icon: Phone,
    label: "Telefone",
    value: "+258 86 407 0001",
    detail: "Segunda a Sexta · 08h00–17h00",
    href: "tel:+258864070001",
    external: false,
  },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState<FormState>(INITIAL_FORM);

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
      {
        threshold: 0.1,
      }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const updateField = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error(
        "Por favor preencha todos os campos obrigatórios."
      );
      return;
    }

    setSending(true);
    setSubmitted(false);

    try {
      /*
       * TODO:
       * Substituir esta simulação pela integração real
       * com o backend / serviço de email.
       *
       * Exemplo:
       *
       * await fetch("/api/contact", {
       *   method: "POST",
       *   headers: {
       *     "Content-Type": "application/json",
       *   },
       *   body: JSON.stringify(form),
       * });
       */

      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      );

      setForm(INITIAL_FORM);
      setSubmitted(true);

      toast.success(
        "Mensagem enviada com sucesso! Entraremos em contacto brevemente."
      );
    } catch {
      toast.error(
        "Não foi possível enviar a mensagem. Tente novamente."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contactos"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{
        backgroundColor: "#1a1a14",
      }}
    >
      {/* =========================================================
          BACKGROUND
      ========================================================= */}

      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.10]"
        style={{
          backgroundImage:
            "url('/manus-storage/yasuke-contact-bg_555da75f.jpg')",
        }}
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(26,26,20,0.92) 0%, rgba(26,26,20,0.96) 100%)",
        }}
      />

      {/* Gold ambient glow */}
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none"
        style={{
          backgroundColor: "#C9A96E",
          opacity: 0.025,
        }}
      />

      {/* =========================================================
          CONTENT
      ========================================================= */}

      <div className="container relative z-10">

        {/* =======================================================
            HEADER
        ======================================================= */}

        <div
          className={`text-center mb-16 lg:mb-20 ${
            visible
              ? "animate-fade-up"
              : "opacity-0"
          }`}
        >
          <p className="section-label mb-4">
            Fale Connosco
          </p>

          <h2
            className="heading-display text-white"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
            }}
          >
            Vamos conversar.
          </h2>

          <p
            className="font-body text-white/40 max-w-xl mx-auto mt-5 leading-relaxed"
            style={{
              fontSize: "0.9rem",
            }}
          >
            Tem uma questão, proposta ou oportunidade de
            colaboração? A equipa Yasuke está disponível para
            ouvir e encontrar consigo as melhores soluções.
          </p>
        </div>

        {/* =======================================================
            CONTACT + FORM
        ======================================================= */}

        <div
          className={`grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start ${
            visible
              ? "animate-fade-up delay-100"
              : "opacity-0"
          }`}
        >

          {/* =====================================================
              CONTACT INFORMATION
          ===================================================== */}

          <div>
            <div className="mb-8">
              <p
                className="font-body text-white/70 uppercase tracking-[0.2em]"
                style={{
                  fontSize: "0.65rem",
                }}
              >
                Contactos
              </p>

              <div
                className="mt-4 w-10 h-px"
                style={{
                  backgroundColor: "#C9A96E",
                }}
              />
            </div>

            <div className="flex flex-col gap-3">
              {contactInfo.map((info) => {
                const Icon = info.icon;

                return (
                  <a
                    key={info.label}
                    href={info.href}
                    target={
                      info.external
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      info.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-start gap-5 p-5 transition-all duration-300"
                    style={{
                      border:
                        "1px solid rgba(255,255,255,0.06)",
                      backgroundColor:
                        "rgba(255,255,255,0.025)",
                    }}
                  >
                    {/* Icon */}
                    <div
                      className="w-10 h-10 shrink-0 flex items-center justify-center transition-all duration-300 group-hover:bg-[#C9A96E]"
                      style={{
                        border:
                          "1px solid rgba(201,169,110,0.25)",
                        backgroundColor:
                          "rgba(201,169,110,0.05)",
                      }}
                    >
                      <Icon
                        size={16}
                        color="#C9A96E"
                        className="group-hover:text-[#1a1a14] transition-colors duration-300"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p
                        className="font-body text-white/30 uppercase tracking-[0.18em] mb-1"
                        style={{
                          fontSize: "0.58rem",
                        }}
                      >
                        {info.label}
                      </p>

                      <p
                        className="font-body text-white/75 group-hover:text-[#C9A96E] transition-colors duration-300"
                        style={{
                          fontSize: "0.85rem",
                        }}
                      >
                        {info.value}
                      </p>

                      <p
                        className="font-body text-white/25 mt-1"
                        style={{
                          fontSize: "0.7rem",
                        }}
                      >
                        {info.detail}
                      </p>
                    </div>

                    {/* Arrow */}
                    <ArrowUpRight
                      size={15}
                      className="text-white/15 group-hover:text-[#C9A96E] transition-colors duration-300"
                    />
                  </a>
                );
              })}
            </div>

            {/* Additional note */}
            <div
              className="mt-8 p-6"
              style={{
                borderLeft:
                  "1px solid rgba(201,169,110,0.5)",
                backgroundColor:
                  "rgba(201,169,110,0.025)",
              }}
            >
              <p
                className="font-body text-white/35 leading-relaxed"
                style={{
                  fontSize: "0.78rem",
                }}
              >
                Para assuntos relacionados às empresas
                do grupo, investimentos ou oportunidades
                de parceria, utilize o formulário ao lado
                ou contacte directamente a nossa equipa.
              </p>
            </div>
          </div>

          {/* =====================================================
              FORM
          ===================================================== */}

          <div
            className="relative"
            style={{
              backgroundColor:
                "rgba(255,255,255,0.035)",
              border:
                "1px solid rgba(201,169,110,0.15)",
            }}
          >
            {/* Form top accent */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #C9A96E, transparent)",
                opacity: 0.6,
              }}
            />

            <div className="p-7 sm:p-9 lg:p-12">

              {/* Form heading */}
              <div className="mb-9">
                <p
                  className="font-body text-white/30 uppercase tracking-[0.2em] mb-3"
                  style={{
                    fontSize: "0.6rem",
                  }}
                >
                  Envie uma mensagem
                </p>

                <h3
                  className="font-body text-white text-xl"
                  style={{
                    fontWeight: 400,
                  }}
                >
                  Estamos à sua disposição.
                </h3>
              </div>

              {/* Success state */}
              {submitted ? (
                <div
                  className="py-12 text-center"
                  aria-live="polite"
                >
                  <div
                    className="w-14 h-14 mx-auto mb-6 flex items-center justify-center rounded-full"
                    style={{
                      backgroundColor:
                        "rgba(201,169,110,0.1)",
                      border:
                        "1px solid rgba(201,169,110,0.3)",
                    }}
                  >
                    <CheckCircle2
                      size={24}
                      color="#C9A96E"
                    />
                  </div>

                  <h4 className="font-body text-white text-lg mb-3">
                    Mensagem recebida.
                  </h4>

                  <p
                    className="font-body text-white/35 max-w-sm mx-auto leading-relaxed"
                    style={{
                      fontSize: "0.82rem",
                    }}
                  >
                    Obrigado pelo seu contacto. A nossa
                    equipa irá analisar a sua mensagem e
                    responder-lhe brevemente.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 font-body text-[#C9A96E] hover:text-white transition-colors uppercase tracking-[0.15em]"
                    style={{
                      fontSize: "0.62rem",
                    }}
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-7"
                >
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-body text-white/40 mb-2 uppercase tracking-[0.15em]"
                        style={{
                          fontSize: "0.6rem",
                        }}
                      >
                        Seu Nome{" "}
                        <span className="text-[#C9A96E]">
                          *
                        </span>
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        maxLength={100}
                        value={form.name}
                        onChange={(e) =>
                          updateField(
                            "name",
                            e.target.value
                          )
                        }
                        placeholder="Nome completo"
                        className="w-full font-body text-white placeholder:text-white/15 bg-transparent outline-none transition-all duration-300"
                        style={{
                          borderBottom:
                            "1px solid rgba(255,255,255,0.12)",
                          padding:
                            "0.75rem 0",
                          fontSize: "0.88rem",
                        }}
                        onFocus={(e) =>
                          (e.currentTarget.style.borderBottomColor =
                            "#C9A96E")
                        }
                        onBlur={(e) =>
                          (e.currentTarget.style.borderBottomColor =
                            "rgba(255,255,255,0.12)")
                        }
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-body text-white/40 mb-2 uppercase tracking-[0.15em]"
                        style={{
                          fontSize: "0.6rem",
                        }}
                      >
                        Seu Email{" "}
                        <span className="text-[#C9A96E]">
                          *
                        </span>
                      </label>

                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        maxLength={150}
                        value={form.email}
                        onChange={(e) =>
                          updateField(
                            "email",
                            e.target.value
                          )
                        }
                        placeholder="email@exemplo.com"
                        className="w-full font-body text-white placeholder:text-white/15 bg-transparent outline-none transition-all duration-300"
                        style={{
                          borderBottom:
                            "1px solid rgba(255,255,255,0.12)",
                          padding:
                            "0.75rem 0",
                          fontSize: "0.88rem",
                        }}
                        onFocus={(e) =>
                          (e.currentTarget.style.borderBottomColor =
                            "#C9A96E")
                        }
                        onBlur={(e) =>
                          (e.currentTarget.style.borderBottomColor =
                            "rgba(255,255,255,0.12)")
                        }
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-body text-white/40 mb-2 uppercase tracking-[0.15em]"
                      style={{
                        fontSize: "0.6rem",
                      }}
                    >
                      Assunto
                    </label>

                    <input
                      id="contact-subject"
                      type="text"
                      autoComplete="off"
                      maxLength={150}
                      value={form.subject}
                      onChange={(e) =>
                        updateField(
                          "subject",
                          e.target.value
                        )
                      }
                      placeholder="Como podemos ajudar?"
                      className="w-full font-body text-white placeholder:text-white/15 bg-transparent outline-none transition-all duration-300"
                      style={{
                        borderBottom:
                          "1px solid rgba(255,255,255,0.12)",
                        padding:
                          "0.75rem 0",
                        fontSize: "0.88rem",
                      }}
                      onFocus={(e) =>
                        (e.currentTarget.style.borderBottomColor =
                          "#C9A96E")
                      }
                      onBlur={(e) =>
                        (e.currentTarget.style.borderBottomColor =
                          "rgba(255,255,255,0.12)")
                      }
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-body text-white/40 mb-2 uppercase tracking-[0.15em]"
                      style={{
                        fontSize: "0.6rem",
                      }}
                    >
                      Sua Mensagem{" "}
                      <span className="text-[#C9A96E]">
                        *
                      </span>
                    </label>

                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      maxLength={2000}
                      value={form.message}
                      onChange={(e) =>
                        updateField(
                          "message",
                          e.target.value
                        )
                      }
                      placeholder="Escreva a sua mensagem..."
                      className="w-full font-body text-white placeholder:text-white/15 bg-transparent outline-none resize-none transition-all duration-300"
                      style={{
                        borderBottom:
                          "1px solid rgba(255,255,255,0.12)",
                        padding:
                          "0.75rem 0",
                        fontSize: "0.88rem",
                      }}
                      onFocus={(e) =>
                        (e.currentTarget.style.borderBottomColor =
                          "#C9A96E")
                      }
                      onBlur={(e) =>
                        (e.currentTarget.style.borderBottomColor =
                          "rgba(255,255,255,0.12)")
                      }
                    />
                  </div>

                  {/* Submit */}
                  <div className="pt-2 flex items-center justify-between gap-5">
                    <p
                      className="font-body text-white/20 hidden sm:block"
                      style={{
                        fontSize: "0.68rem",
                      }}
                    >
                      * Campos obrigatórios
                    </p>

                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-gold inline-flex items-center justify-center gap-3 min-w-[150px]"
                      style={{
                        opacity: sending ? 0.65 : 1,
                        cursor: sending
                          ? "wait"
                          : "pointer",
                      }}
                      aria-label={
                        sending
                          ? "A enviar mensagem"
                          : "Enviar mensagem"
                      }
                    >
                      {sending ? (
                        <>
                          <span>
                            A Enviar...
                          </span>

                          <span
                            className="w-3 h-3 rounded-full border border-[#1a1a14] border-t-transparent animate-spin"
                            aria-hidden="true"
                          />
                        </>
                      ) : (
                        <>
                          <span>
                            Enviar Mensagem
                          </span>

                          <Send
                            size={14}
                            strokeWidth={1.5}
                          />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}