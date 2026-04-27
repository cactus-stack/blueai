"use client";

// HeroSection · la pieza más complicada del sitio.
// Combina 3 cosas: split-screen "before/after" con cursor, swap de pantalla
// del celular según la card en hover, y geolocalización por IP (la región
// detectada decide qué fotos se cargan de fondo).
//
// Pacto de izq/der: las cards de la izquierda hablan de problemas
// (inundaciones, blackout) y las de la derecha de protección (alertas,
// familia). El cursor sobre una card mueve el slider para que el lado de
// la imagen que "machea" con la card domine la pantalla.

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useRegion } from "@/lib/useRegion";

type BenefitKey =
  | "mantente-a-salvo"
  | "escudo-digital"
  | "ia-empatica"
  | "notificaciones"
  | "proteccion-familiar";

type Benefit = {
  benefitKey: BenefitKey;
  title: string;
  description: string;
};

const leftCards: Benefit[] = [
  {
    benefitKey: "mantente-a-salvo",
    title: "Mantente a Salvo",
    description:
      "Nuestro mapa muestra inundaciones, zonas de riesgo, refugios, comedores comunitarios, etc. Información centralizada para tu seguridad.",
  },
  {
    benefitKey: "escudo-digital",
    title: "Escudo Digital",
    description:
      "Todo lo que necesita saber Bluai lo pone en tus manos, nuestro modo offline y la comunicación Bluetooth te mantienen seguro.",
  },
];

const rightCards: Benefit[] = [
  {
    benefitKey: "notificaciones",
    title: "Notificaciones Geolocalizadas",
    description:
      "Calculamos la distancia entre tu ubicación y el huracán mediante algoritmos avanzados, y te informamos con alertas escalonadas SIAT-CT para actuar con total seguridad.",
  },
  {
    benefitKey: "proteccion-familiar",
    title: "Protección Familiar",
    description:
      "Fomentamos la Cultura de Prevención. Bluai te acompaña en todo momento e incluso geolocaliza a tus seres queridos en tiempo real para verificar su seguridad.",
  },
];

const centerCard: Benefit = {
  benefitKey: "ia-empatica",
  title: "IA Empática",
  description:
    "Nuestra IA te acompaña y guía en todo momento, especialmente cuando más lo necesitas.",
};

type PhoneScreenInfo = { src: string; label: string };

// Estado por defecto: sin overlay. El SVG del celular (`telefono.svg`)
// ya muestra el splash con el logo de Bluai dentro de la pantalla.
const PHONE_SCREENS: Record<BenefitKey, PhoneScreenInfo> = {
  "mantente-a-salvo": {
    src: "/bluai-assets/mantente-a-salvo.jpg",
    label: "Mantente a Salvo",
  },
  "escudo-digital": {
    src: "/bluai-assets/escudo-digital.jpg",
    label: "Escudo Digital",
  },
  "ia-empatica": {
    src: "/bluai-assets/ia-empatica.jpg",
    label: "IA Empática",
  },
  notificaciones: {
    src: "/bluai-assets/pantalla-config.jpg",
    label: "Notificaciones",
  },
  "proteccion-familiar": {
    src: "/bluai-assets/proteccion-familiar.jpg",
    label: "Protección Familiar",
  },
};

const DEFAULT_SLIDER_POSITION = 0.5;

// Posición del slider que corresponde a cada card.
// Cards izquierdas (problemas) → cursor a la izq → mayor área a la der = Otis dominante.
// Cards derechas (protección) → cursor a la der → mayor área a la izq = bonito dominante.
const CARD_SLIDER_POSITION: Record<BenefitKey, number> = {
  "mantente-a-salvo": 0.22,
  "escudo-digital": 0.22,
  "ia-empatica": DEFAULT_SLIDER_POSITION,
  notificaciones: 0.78,
  "proteccion-familiar": 0.78,
};

type CardProps = Benefit & {
  onActivate: (key: BenefitKey) => void;
  onDeactivate: () => void;
  variant?: "default" | "compact";
  active?: boolean;
};

function Card({
  title,
  description,
  benefitKey,
  onActivate,
  onDeactivate,
  variant = "default",
  active = false,
}: CardProps) {
  const compact = variant === "compact";
  return (
    <button
      type="button"
      onMouseEnter={() => onActivate(benefitKey)}
      onFocus={() => onActivate(benefitKey)}
      onMouseLeave={onDeactivate}
      onBlur={onDeactivate}
      onClick={() => onActivate(benefitKey)}
      className={`w-full text-left rounded-[18px] bg-blu/95 text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)] outline-none ring-white/60 backdrop-blur-sm transition focus-visible:ring-2 ${
        active ? "ring-2" : ""
      } ${compact ? "p-3" : "p-4 sm:p-5"}`}
    >
      <h3
        className={`font-bold leading-tight ${
          compact ? "text-[12px]" : "text-base sm:text-lg"
        }`}
      >
        {title}
      </h3>
      <p
        className={`mt-1 leading-snug text-white/95 ${
          compact ? "text-[10px]" : "mt-1.5 text-[12px] sm:text-[13px]"
        }`}
      >
        {description}
      </p>
    </button>
  );
}

function PhoneScreen({ activeKey }: { activeKey: BenefitKey | null }) {
  // Sin card activa → no renderizar overlay; se ve el splash del SVG.
  if (!activeKey) return null;

  const screen = PHONE_SCREENS[activeKey];
  const insetStyle = {
    top: "3%",
    bottom: "3%",
    left: "6%",
    right: "6%",
  } as const;

  return (
    <div
      className="pointer-events-none absolute overflow-hidden rounded-[22px]"
      style={insetStyle}
    >
      <Image
        key={activeKey}
        src={screen.src}
        alt={screen.label}
        fill
        sizes="240px"
        className="object-cover"
      />
    </div>
  );
}

export default function HeroSection() {
  const { primary } = useRegion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [sliderPosition, setSliderPosition] = useState(DEFAULT_SLIDER_POSITION);
  const [activeScreen, setActiveScreen] = useState<BenefitKey | null>(null);

  // Desktop: el slider se mueve con el cursor.
  // En mobile no se dispara porque no hay mousemove → ahí mandan los handlers
  // de tap en cada card (ver activateCard).
  useEffect(() => {
    function onMove(e: MouseEvent) {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Cursor fuera del hero → ignorar (evita que el slider se "atore" en una
      // posición rara cuando el usuario regresa scrolleando).
      if (
        e.clientY < rect.top ||
        e.clientY > rect.bottom ||
        e.clientX < rect.left ||
        e.clientX > rect.right
      ) {
        return;
      }
      const pct = (e.clientX - rect.left) / rect.width;
      setSliderPosition(Math.max(0, Math.min(1, pct)));
    }
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  function activateCard(key: BenefitKey) {
    setActiveScreen(key);
    setSliderPosition(CARD_SLIDER_POSITION[key]);
  }

  function deactivateCard() {
    setActiveScreen(null);
    setSliderPosition(DEFAULT_SLIDER_POSITION);
  }

  const revealPct = `${(sliderPosition * 100).toFixed(2)}%`;
  const clipInsetRight = `${((1 - sliderPosition) * 100).toFixed(2)}%`;

  const cardHandlers = {
    onActivate: activateCard,
    onDeactivate: deactivateCard,
  };

  return (
    <section
      ref={sectionRef}
      id="inicio"
      // En desktop la altura es exacta al viewport (h-[100dvh]) para que la
      // card IA Empática siempre quede visible sin scroll. En mobile se usa
      // min-h porque el contenido apilado pide más espacio.
      className="relative min-h-[100dvh] overflow-hidden rounded-b-[40px] sm:rounded-b-[52px] lg:h-[100dvh] lg:min-h-[760px]"
    >
      <div className="absolute inset-0">
        <Image
          src={primary.heroAfter}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Capa "before" (Acapulco bonito) clipeada por el slider.
            Truco: renderizar las dos imágenes una encima de la otra y usar
            clip-path para revelar la de arriba según la posición del cursor.
            Más performante que mover ambas con transforms. */}
        <div
          className="absolute inset-0"
          style={{
            clipPath: `inset(0 ${clipInsetRight} 0 0)`,
            transition: "clip-path 250ms ease-out",
          }}
        >
          <Image
            src={primary.heroBefore}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(0, 117, 210, 0.72)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#013a7a]/40 via-transparent to-[#01265a]/55" />

        <div
          className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-white/45 shadow-[0_0_12px_rgba(255,255,255,0.4)]"
          style={{
            left: revealPct,
            transition: "left 250ms ease-out",
          }}
        />
      </div>

      <div className="relative flex h-full min-h-full flex-col px-4 pb-8 pt-24 sm:px-6 sm:pb-12 sm:pt-28 lg:pb-12 lg:pt-28">
        <div className="mx-auto w-full max-w-6xl text-center">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
            Protegerlos depende de ti
          </h1>
        </div>

        {/* Mobile: 2 columnas (celular izq + cards der). Desktop: 3 columnas. */}
        <div className="relative mx-auto mt-5 grid w-full max-w-6xl flex-1 grid-cols-[auto_1fr] items-center gap-3 sm:gap-4 lg:mt-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          {/* Cards izquierdas (desktop) */}
          <div className="hidden flex-col gap-3 sm:gap-4 lg:order-1 lg:flex">
            {leftCards.map((c) => (
              <Card
                key={c.benefitKey}
                {...c}
                {...cardHandlers}
                active={activeScreen === c.benefitKey}
              />
            ))}
          </div>

          {/* Celular */}
          <div className="order-1 flex items-center justify-center lg:order-2">
            <div className="relative">
              <Image
                src="/bluai-assets/telefono.svg"
                alt="Bluai app"
                width={260}
                height={520}
                priority
                className="h-auto w-[44vw] max-w-[260px] drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)] sm:w-[44vw] lg:w-[210px] xl:w-[230px]"
              />
              <PhoneScreen activeKey={activeScreen} />
            </div>
          </div>

          {/* Cards mobile (4 stacked compact a la derecha del celular) */}
          <div className="order-2 flex flex-col gap-2 sm:gap-3 lg:hidden">
            {[...leftCards, ...rightCards].map((c) => (
              <Card
                key={c.benefitKey}
                variant="compact"
                {...c}
                {...cardHandlers}
                active={activeScreen === c.benefitKey}
              />
            ))}
          </div>

          {/* Cards derechas (desktop) */}
          <div className="order-3 hidden flex-col gap-3 sm:gap-4 lg:flex">
            {rightCards.map((c) => (
              <Card
                key={c.benefitKey}
                {...c}
                {...cardHandlers}
                active={activeScreen === c.benefitKey}
              />
            ))}
          </div>
        </div>

        {/* Card central IA Empática (full width abajo) */}
        <div className="relative mx-auto mt-4 w-full max-w-3xl sm:mt-5">
          <button
            type="button"
            onMouseEnter={() => activateCard(centerCard.benefitKey)}
            onFocus={() => activateCard(centerCard.benefitKey)}
            onMouseLeave={deactivateCard}
            onBlur={deactivateCard}
            onClick={() => activateCard(centerCard.benefitKey)}
            className={`w-full rounded-[18px] bg-blu/95 px-5 py-3.5 text-center text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)] outline-none ring-white/60 backdrop-blur-sm transition focus-visible:ring-2 sm:px-8 sm:py-4 ${
              activeScreen === centerCard.benefitKey ? "ring-2" : ""
            }`}
          >
            <h3 className="text-base font-bold sm:text-lg">{centerCard.title}</h3>
            <p className="mt-1 text-[11px] text-white/95 sm:text-xs">
              {centerCard.description}
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}
