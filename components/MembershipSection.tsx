// MembershipSection · los 4 planes de Bluai.
// Bluai (gratis) está marcado como `highlighted` para mostrar el glow azul,
// pero todas las cards comparten dimensiones. El zoom-on-hover es a
// propósito para invitar al click.

import Image from "next/image";

type Plan = {
  name: string;
  tagline: string;
  icon: string;
  bg: string;
  border: string;
  textColor: string;
  buttonColor: string;
  features: string[];
  cta: string;
  ctaHref: string;
  footnote?: string;
  highlighted?: boolean;
};

const plans: Plan[] = [
  {
    name: "Bluai",
    tagline: "PROTECCIÓN PERSONAL · GRATIS",
    icon: "/bluai-assets/corazon-icono.png",
    bg: "bg-blu",
    border: "border-[#88E0FF]",
    textColor: "text-white",
    buttonColor: "text-blu",
    features: [
      "IA Empática Offline (sin internet)",
      "Mapa de Riesgos y Apoyo",
      "Alertas SIAT-CT Oficiales",
    ],
    cta: "Descargar",
    ctaHref: "#",
    highlighted: true,
  },
  {
    name: "Bluai Safe",
    tagline: "PROTECCIÓN FAMILIAR",
    icon: "/bluai-assets/estrella-icono.png",
    bg: "bg-blu-teal",
    border: "border-blu-tealBd",
    textColor: "text-white",
    buttonColor: "text-blu-teal",
    features: [
      "Todo el plan Gratuito",
      "Geolocalización de Familiares",
      "Botón de Pánico para tu red de apoyo",
    ],
    cta: "Suscríbete",
    ctaHref: "/contacto?motivo=safe",
  },
  {
    name: "Blu Guard",
    tagline: "PROTECCIÓN CORPORATIVA",
    icon: "/bluai-assets/trespuntos-icono.png",
    bg: "bg-blu-violet",
    border: "border-blu-violetBd",
    textColor: "text-white",
    buttonColor: "text-blu-violet",
    features: [
      "Todo el plan Safe",
      "Gestión de Personal Crítico",
      "Dashboard Predictivo Centralizado",
      "Comunicación Ininterrumpida",
    ],
    cta: "Cotizar",
    ctaHref: "/contacto?motivo=guard",
  },
  {
    name: "Blu Edu",
    tagline: "PROTECCIÓN ESCOLAR · GRATIS",
    icon: "/bluai-assets/medalla-icono.png",
    bg: "bg-blu-amber",
    border: "border-blu-amberBd",
    textColor: "text-white",
    buttonColor: "text-blu-amber",
    features: [
      "Todo el plan Gratuito",
      "Geolocalización en tiempo real",
      "Botón de Pánico",
      "Módulos de Resiliencia",
    ],
    footnote: "Ideal para escuelas, universidades, ONGs y gobiernos estatales.",
    cta: "Solicita Información",
    ctaHref: "/contacto?motivo=edu",
  },
];

function CheckIcon() {
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-green">
      <svg
        className="h-3 w-3 text-blu-navy900"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div
      className={`relative flex flex-col rounded-card border-4 ${plan.border} ${plan.bg} px-6 py-8 transition duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl ${
        plan.highlighted ? "shadow-bluGlow" : ""
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <Image
          src={plan.icon}
          alt=""
          width={40}
          height={40}
          className="h-9 w-9 object-contain"
        />
        <h3 className={`mt-3 text-2xl font-bold ${plan.textColor}`}>
          {plan.name}
        </h3>
        <p
          className={`mt-1 text-[11px] font-semibold uppercase tracking-wider ${plan.textColor} opacity-90`}
        >
          {plan.tagline}
        </p>
      </div>

      <ul className="mt-8 flex flex-1 flex-col gap-4">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className={`flex items-start gap-3 text-[14px] font-medium ${plan.textColor}`}
          >
            <CheckIcon />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {plan.footnote ? (
        <p className={`mt-6 text-xs italic ${plan.textColor} opacity-90`}>
          {plan.footnote}
        </p>
      ) : null}

      <a
        href={plan.ctaHref}
        className={`mt-8 rounded-pill bg-white py-3 text-center text-base font-bold uppercase tracking-wider ${plan.buttonColor} transition hover:brightness-95`}
      >
        {plan.cta}
      </a>
    </div>
  );
}

export default function MembershipSection() {
  return (
    <section
      id="membresias"
      className="bg-navy-band px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
            Antes, durante o después,
            <br className="hidden sm:block" /> con Bluai sabes qué hacer
          </h2>
          <p className="mt-3 text-lg text-white/80 sm:text-xl">
            Elige la protección que necesitas
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
