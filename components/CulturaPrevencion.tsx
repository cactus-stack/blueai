"use client";

// CulturaPrevencion · 4 tips de protección civil.
// La imagen de fondo cambia según la región "secundaria" del visitante
// (la zona espejo definida en regions.ts) — refuerza visualmente que
// Bluai cubre todo México. En v2 cada card debería linkear a su propia
// subpágina con más contenido; por ahora el "Saber más" es placeholder.

import Image from "next/image";
import { useRegion } from "@/lib/useRegion";

type Card = {
  number: string;
  title: string;
  description: string;
  accent: string;
  textColor: string;
};

// Orden y colores según diseño:
// 01 azul, 02 verde, 03 violeta, 04 rojo.
const cards: Card[] = [
  {
    number: "01",
    title: "Proteger el Hogar",
    description:
      "Reforzando tu seguridad mediante la adecuación integral de tu vivienda. Sugiriendo mejoras preventivas para mitigar riesgos ante condiciones climáticas extremas. Bluai te guía para prepararte de forma oportuna.",
    accent: "bg-blu-linkAlt",
    textColor: "text-blu-linkAlt",
  },
  {
    number: "02",
    title: "Colectar Víveres",
    description:
      "Asegurando tu tranquilidad mediante la recolección anticipada de suministros esenciales: agua, medicamentos, pilas, botiquín. Bluai te guía para abastecer tu hogar de forma organizada, económica y alineada a tus necesidades.",
    accent: "bg-emerald-500",
    textColor: "text-emerald-600",
  },
  {
    number: "03",
    title: "Ubicación de Refugios",
    description:
      "Garantizando tu bienestar mediante el conocimiento anticipado de albergues oficiales, centros de asistencia y comedores cercanos. Bluai te guía para identificar tu punto de protección de forma clara, ágil y confiable.",
    accent: "bg-violet-600",
    textColor: "text-violet-600",
  },
  {
    number: "04",
    title: "Proteger Documentos",
    description:
      "Resguardando tu identidad mediante el cuidado de tu información valiosa: actas, pólizas e identificaciones en bolsas herméticas y respaldos digitalizados. Bluai te guía para mantener tus documentos protegidos.",
    accent: "bg-red-500",
    textColor: "text-red-500",
  },
];

export default function CulturaPrevencion() {
  const { secondary } = useRegion();

  return (
    <section id="cultura" className="bg-blu-softBg">
      <div className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-center sm:text-left">
          <div>
            <h2 className="text-3xl font-extrabold uppercase text-ink-muted sm:text-4xl lg:text-5xl">
              Cultura Prevención
            </h2>
            <p className="mt-3 max-w-xl text-base text-ink-muted">
              Información puntual. Lo que debes hacer antes del impacto.
            </p>
          </div>
          <button
            type="button"
            className="shrink-0 rounded-pill bg-blu-blue100 px-7 py-3 text-sm font-bold uppercase tracking-wide text-[#0730AE] transition hover:brightness-95"
          >
            Menú selectivo
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-0">
          <Image
            src={secondary.heroBefore}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-white/30" />
        </div>

        <div className="relative px-4 pb-20 pt-10 sm:px-6">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
              <article
                key={card.number}
                className="relative flex flex-col overflow-hidden rounded-bl-lg bg-white p-6 shadow-cardLg"
              >
                <p
                  className={`text-sm font-extrabold tracking-wider ${card.textColor}`}
                >
                  {card.number}
                </p>
                <h3 className="mt-2 text-xl font-bold text-black">
                  {card.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-black/80">
                  {card.description}
                </p>
                <a
                  href="#"
                  className={`mt-6 inline-block text-xs font-extrabold tracking-wider underline underline-offset-4 ${card.textColor}`}
                >
                  SABER MÁS
                </a>
                <span
                  className={`absolute inset-x-0 bottom-0 h-1 ${card.accent}`}
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
