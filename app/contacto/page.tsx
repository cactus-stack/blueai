import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "./ContactForm";

// Página /contacto · form a la izquierda, foto de Acapulco a la derecha
// (solo desktop). En mobile se omite la imagen para no estorbar al form.

export const metadata: Metadata = {
  title: "Contáctanos · Bluai",
  description:
    "Escríbenos para conocer planes, alianzas o solicitar información sobre Bluai.",
};

const motivos = [
  { value: "info", label: "Información General (Plan gratuito)" },
  { value: "safe", label: "Membresía Familiar Bluai Safe" },
  { value: "guard", label: "Soluciones Corporativas / Gobierno (Blu Guard)" },
  { value: "edu", label: "Bluai Edu (Escuelas y ONGs)" },
  { value: "prensa", label: "Prensa y Medios (Kit de Prensa)" },
  { value: "alianzas", label: "Alianzas Estratégicas y Donativos" },
];

export default function ContactoPage() {
  return (
    <main className="bg-white pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="order-2 lg:order-1">
            <header className="mb-8">
              <h1 className="text-4xl font-extrabold leading-tight text-ink-muted sm:text-5xl">
                Contáctanos
              </h1>
              <p className="mt-2 text-base text-ink-muted sm:text-lg">
                Saber qué hacer, lo cambia todo
              </p>
            </header>

            <ContactForm motivos={motivos} />
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[28px] shadow-cardLg">
              <Image
                src="/bluai-assets/acapulco-restored.png"
                alt="Costa mexicana protegida"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
