// SaberQueHacer · video hero (spot de marca, ~20s con voz en off) +
// frase ancla del eslogan. Este bloque va FUERA del navy band de
// MembershipSection a propósito — el storytelling pide pausa visual
// entre "elige plan" y el remate emocional.

import VideoPlaceholder from "./VideoPlaceholder";

export default function SaberQueHacer() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <VideoPlaceholder
            src="/bluai-assets/hero.mp4"
            autoplay
            title="Bluai · video hero"
          />
        </div>

        <div className="order-1 text-center lg:order-2 lg:text-left">
          <h2 className="text-3xl font-extrabold uppercase leading-tight text-ink-muted sm:text-4xl lg:text-5xl">
            Saber qué hacer,
            <br />
            <span className="text-alert">lo cambia todo</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
