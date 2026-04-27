// StatsSection · datos duros del impacto de huracanes en México.
// Los números provienen del análisis de las 400 encuestas del cliente +
// fuentes gubernamentales. Para actualizar los stats basta con editar el
// array `stats`.

import VideoPlaceholder from "./VideoPlaceholder";

type Stat = {
  eyebrow: "IMPACTO HUMANO" | "IMPACTO ECONÓMICO";
  value: string;
  detail: string;
  fullWidth?: boolean;
};

// 5 cards en grid 2-2-1 según diseño. La última se extiende a todo el ancho
// (col-span-2 en `sm:` para arriba) — es el remate visual del bloque.
const stats: Stat[] = [
  {
    eyebrow: "IMPACTO HUMANO",
    value: "200–300",
    detail: "Muertes/año relacionadas con huracanes y lluvias",
  },
  {
    eyebrow: "IMPACTO HUMANO",
    value: "50–150",
    detail: "Muertes por un huracán extremo",
  },
  {
    eyebrow: "IMPACTO HUMANO",
    value: "3,000",
    detail: "Muertes aproximadamente en la última década",
  },
  {
    eyebrow: "IMPACTO ECONÓMICO",
    value: "$1B – $5B USD",
    detail: "Promedio anual",
  },
  {
    eyebrow: "IMPACTO ECONÓMICO",
    value: "Pérdidas hasta por $16B USD",
    detail: "En un solo evento extremo",
    fullWidth: true,
  },
];

function StatCard({ stat }: { stat: Stat }) {
  return (
    <article
      className={`flex flex-col items-center justify-center gap-2 rounded-stat bg-alert-danger px-4 py-6 text-center sm:gap-3 sm:px-8 sm:py-10 ${
        stat.fullWidth ? "col-span-2" : ""
      }`}
    >
      <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-alert sm:text-xs">
        {stat.eyebrow}
      </p>
      <p
        className={`font-extrabold text-alert ${
          stat.fullWidth ? "text-2xl sm:text-4xl" : "text-2xl sm:text-5xl"
        }`}
      >
        {stat.value}
      </p>
      <p className="max-w-[28ch] text-[10px] font-bold uppercase tracking-wide text-alert sm:text-xs">
        {stat.detail}
      </p>
    </article>
  );
}

export default function StatsSection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Bloque superior: título + párrafo a la izquierda, 5 stats a la derecha. */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <h2 className="text-3xl font-extrabold uppercase leading-[1.05] text-ink-muted sm:text-4xl lg:text-[44px]">
              Familias mexicanas en{" "}
              <span className="text-alert">peligro constante</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-muted">
              Cada año, huracanes más intensos ponen en riesgo a millones de
              personas. Hablamos de ciudades enteras, hogares, familias,
              infraestructura y la economía nacional. El tiempo de reacción, la
              información adecuada y el nivel de preparación pueden marcar la
              diferencia entre estar a salvo o no.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {stats.map((s) => (
              <StatCard key={s.value} stat={s} />
            ))}
          </div>
        </div>

        {/* Bloque inferior: video con título a 2 líneas. */}
        <div className="mt-16 sm:mt-20">
          <p className="mb-6 text-center text-2xl font-extrabold uppercase leading-tight text-ink-muted sm:text-3xl lg:text-4xl">
            La realidad que
            <br />
            <span className="text-alert">no podemos ignorar</span>
          </p>
          <VideoPlaceholder
            src="/bluai-assets/datos-duros.mp4"
            autoplay
            title="Datos duros · Bluai"
          />
        </div>
      </div>
    </section>
  );
}
