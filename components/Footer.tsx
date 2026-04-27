"use client";

// Footer · 4 columnas en desktop. En mobile el orden cambia (Logo →
// Newsletter → Navegación → Legal) usando `order-*` con override en `lg:`.
// El form del newsletter todavía no postea a ningún lado (preventDefault),
// falta cablear el provider de email marketing.

import Image from "next/image";
import Link from "next/link";

type NavLink = { label: string; href: string };

const navCol: NavLink[] = [
  { label: "Situación climática", href: "/situacion-climatica" },
  { label: "Propuesta de valor", href: "/propuesta-de-valor" },
  { label: "Nuestros productos", href: "/#membresias" },
  { label: "Donaciones", href: "/contacto?motivo=alianzas" },
];

const legalCol: NavLink[] = [
  { label: "Consulta nuestro aviso de privacidad", href: "/aviso-de-privacidad" },
  { label: "Términos de servicio", href: "/terminos-de-servicio" },
  { label: "Kit de prensa", href: "/kit-de-prensa" },
];

export default function Footer() {
  return (
    <footer className="bg-white px-4 py-16 sm:px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div className="order-1">
          <Image
            src="/bluai-assets/logo-footer.png"
            alt="Bluai"
            width={160}
            height={48}
            style={{ height: "auto" }}
            className="w-36 sm:w-40"
          />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-slate-500">
            Prevención avanzada y acción comunitaria impulsadas por inteligencia
            artificial e información oficial del Gobierno de México para
            enfrentar la crisis climática.
          </p>
        </div>

        <div className="order-3 lg:order-2">
          <h4 className="border-b-2 border-blu pb-2 text-sm font-bold uppercase tracking-wide text-blu-navy900">
            Navegación
          </h4>
          <ul className="mt-5 flex flex-col gap-3">
            {navCol.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-600 transition hover:text-blu"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="order-4 lg:order-3">
          <h4 className="border-b-2 border-blu pb-2 text-sm font-bold uppercase tracking-wide text-blu-navy900">
            Legal
          </h4>
          <ul className="mt-5 flex flex-col gap-3">
            {legalCol.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-600 transition hover:text-blu"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="order-2 lg:order-4">
          <h4 className="border-b-2 border-blu pb-2 text-sm font-bold uppercase tracking-wide text-blu-navy900">
            Únete a la cultura de prevención
          </h4>
          <p className="mt-5 text-sm leading-relaxed text-slate-500">
            Recibe contenido exclusivo sobre seguridad familiar que fortalece a
            nuestra comunidad antes, durante y después del paso del huracán.
          </p>
          <form
            className="mt-5 flex items-stretch gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Correo electrónico"
              className="w-full rounded-md bg-slate-100 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Unirme a Bluai"
              className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-md bg-blu-navy900 text-white transition hover:bg-blu-navy700"
            >
              <span className="text-lg font-bold leading-none">&raquo;</span>
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
        <p>© {new Date().getFullYear()} Bluai. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
