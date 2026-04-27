// SocialCTA · invitación a redes + 6 íconos.
// HACK temporal: todos los hrefs apuntan al canal de YouTube oficial
// del cliente mientras se unifican las cuentas. Cuando llegue el set
// final, solo hay que swap de la constante UNIFIED_HREF.

import Image from "next/image";

type Social = {
  label: string;
  href: string;
  node: React.ReactNode;
};

// Mientras Iván unifica las redes, todos los íconos apuntan a su canal de
// YouTube. Cuando entreguen el set final, sustituir cada href.
const UNIFIED_HREF =
  "https://youtube.com/@blueye_hurricane_alert?si=4i_UaF3j0iyB9Fqt";

// Orden según diseño: Instagram → TikTok → LinkedIn → YouTube → Facebook → X.
const socials: Social[] = [
  {
    label: "Instagram",
    href: UNIFIED_HREF,
    node: (
      <Image
        src="/bluai-assets/instagram-icono.png"
        alt=""
        width={28}
        height={28}
        className="h-7 w-7"
      />
    ),
  },
  {
    label: "TikTok",
    href: UNIFIED_HREF,
    node: (
      <Image
        src="/bluai-assets/tiktok-icono.png"
        alt=""
        width={28}
        height={28}
        className="h-7 w-7"
      />
    ),
  },
  {
    label: "LinkedIn",
    href: UNIFIED_HREF,
    node: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#0A66C2]" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.268 2.37 4.268 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: UNIFIED_HREF,
    node: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#FF0000]" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: UNIFIED_HREF,
    node: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#1877F2]" fill="currentColor">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.412c0-3.017 1.792-4.686 4.533-4.686 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.49 0-1.955.93-1.955 1.886v2.266h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: UNIFIED_HREF,
    node: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-black" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function SocialCTA() {
  return (
    <section id="comunidad" className="bg-blu-navy900 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
        <div>
          <h2 className="max-w-xl text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
            ¿Quieres aprender más sobre prevención?
          </h2>
          <p className="mt-6 text-base font-medium text-white/90 sm:text-lg">
            Únete a nuestra comunidad y prepárate cada día.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 lg:items-end">
          <div className="grid w-full max-w-[220px] grid-cols-3 justify-items-center gap-2 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-pill bg-white transition hover:brightness-95 sm:h-14 sm:w-14"
              >
                {s.node}
              </a>
            ))}
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-white/80 sm:text-sm">
            Nuestras redes sociales
          </p>
        </div>
      </div>
    </section>
  );
}
