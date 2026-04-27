import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SiatechSignature from "@/components/SiatechSignature";
import "./globals.css";

// ----------------------------------------------------------------------
// Bluai · landing page
// Made with ❤️ by Siatech
// ----------------------------------------------------------------------

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Cuando se defina el dominio prod definitivo, basta con setear la env var
// NEXT_PUBLIC_SITE_URL en el host. El fallback apunta al dominio del kit
// de prensa.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bluai.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bluai — Saber qué hacer, lo cambia todo",
    template: "%s · Bluai",
  },
  description:
    "Escudo digital de prevención ante huracanes. IA empática offline, alertas SIAT-CT geolocalizadas, mapas de refugios y protección familiar para todo México.",
  applicationName: "Bluai",
  authors: [{ name: "Siatech" }],
  creator: "Siatech",
  publisher: "Bluai",
  keywords: [
    "Bluai",
    "prevención huracanes",
    "alertas tempranas México",
    "SIAT-CT",
    "protección civil",
    "app huracanes",
    "IA empática",
    "escudo digital",
    "mapa de refugios",
    "geolocalización familiar",
    "Protección Civil México",
    "prevención de desastres",
  ],
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: SITE_URL,
    siteName: "Bluai",
    title: "Bluai — Saber qué hacer, lo cambia todo",
    description:
      "Prevención avanzada y acción comunitaria impulsadas por inteligencia artificial e información oficial del Gobierno de México.",
    images: [
      {
        url: "/bluai-assets/logo.svg",
        width: 1200,
        height: 630,
        alt: "Bluai — Escudo digital ante huracanes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bluai — Saber qué hacer, lo cambia todo",
    description:
      "Escudo digital ante huracanes. IA offline, alertas SIAT-CT y protección familiar en una sola app.",
    images: ["/bluai-assets/logo.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/bluai-assets/logo.svg",
    shortcut: "/bluai-assets/logo.svg",
    apple: "/bluai-assets/logo.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#01356D",
  width: "device-width",
  initialScale: 1,
};

// JSON-LD para que Google entienda quién es Bluai y qué hace.
// Cuando existan cuentas oficiales en redes, conviene agregar las URLs
// reales en `sameAs`.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Bluai",
  url: SITE_URL,
  logo: `${SITE_URL}/bluai-assets/logo.svg`,
  description:
    "Ecosistema tecnológico para la resiliencia climática enfocado en prevención, mitigación y respuesta ante huracanes en México.",
  foundingDate: "2026",
  contactPoint: {
    "@type": "ContactPoint",
    email: "contacto@bluai.com",
    contactType: "customer support",
    areaServed: "MX",
    availableLanguage: ["Spanish"],
  },
  sameAs: [
    // TODO: actualizar cuando se unifiquen las cuentas oficiales del cliente.
    "https://youtube.com/@blueye_hurricane_alert",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Bluai",
  url: SITE_URL,
  inLanguage: "es-MX",
  publisher: { "@type": "Organization", name: "Bluai" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX" className={inter.variable}>
      <body className="bg-white font-sans text-slate-800 antialiased">
        <Header />
        {children}
        <Footer />
        <SiatechSignature />

        {/* structured data — schema.org */}
        <Script
          id="ld-organization"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Script
          id="ld-website"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </body>
    </html>
  );
}
