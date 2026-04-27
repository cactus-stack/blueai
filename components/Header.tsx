import Image from "next/image";
import Link from "next/link";

// Header · sticky en la parte superior con shadow ligera. Los badges de
// stores aparecen en sm+ (en mobile solo el menú hamburguesa). Los links
// del nav abren con `/#section` para que funcione desde cualquier ruta.

const navLinks = [
  { href: "/#inicio", label: "Inicio", active: true },
  { href: "/#membresias", label: "Membresías" },
  { href: "/#cultura", label: "Cultura Prevención" },
  { href: "/contacto", label: "Contáctanos" },
];

const stores = [
  {
    label: "Descargar en App Store",
    src: "/bluai-assets/AppStore.svg",
    href: "#",
  },
  {
    label: "Descargar en Google Play",
    src: "/bluai-assets/googleplaystore.svg",
    href: "#",
  },
];

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-4 pt-4 sm:px-6 sm:pt-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3 shadow-[0_4px_16px_-8px_rgba(15,23,42,0.18)] sm:px-6 sm:py-4">
        <Link href="/#inicio" className="flex items-center">
          <Image
            src="/bluai-assets/logo.svg"
            alt="Bluai"
            width={140}
            height={40}
            priority
            style={{ height: "auto" }}
            className="w-28 sm:w-36"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-[15px] font-bold transition-colors ${
                link.active
                  ? "text-blu-link"
                  : "text-ink-muted2 hover:text-blu-link"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {stores.map((store, i) => (
            <a
              key={store.label}
              href={store.href}
              aria-label={store.label}
              // El App Store solo aparece desde sm+ porque en mobile se
              // mostraba muy apretado al lado del hamburguesa.
              className={`shrink-0 items-center rounded-xl border border-slate-200 px-2 py-1.5 transition hover:border-blu hover:shadow-sm sm:px-3 ${
                i === 0 ? "hidden sm:flex" : "flex"
              }`}
            >
              <Image
                src={store.src}
                alt=""
                width={120}
                height={36}
                style={{ height: "auto" }}
                className="w-20 sm:w-24 lg:w-28"
              />
            </a>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden"
          aria-label="Abrir menú"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
