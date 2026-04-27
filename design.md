# Bluai · Design & Architecture Doc

Documento de referencia del proyecto. Cubre decisiones de diseño, arquitectura del frontend, contenido, interacciones y pendientes. Pensado para que un programador o IA que llegue al proyecto pueda continuarlo sin contexto previo.

---

## 1. Overview

**Bluai** (anteriormente *BlueEye*) es un ecosistema tecnológico mexicano para resiliencia climática enfocado en prevención, mitigación y respuesta ante huracanes. La app móvil ofrece IA empática offline, alertas SIAT-CT geolocalizadas, mapa de refugios y protección familiar.

Este repositorio contiene la **landing page** que precede al lanzamiento (mayo 2026). Es la cara pública del proyecto: vende la propuesta de valor, presenta los 4 planes, educa sobre prevención y captura leads.

- **Cliente:** Hector Ivan Resendiz Miranda (CEO Bluai), contacto vía Úrsula (PM).
- **Equipo:** Diana Rendón (diseño), Oscar Bucio (desarrollo).
- **Agencia:** Siatech.
- **Stakeholder técnico:** Edgar (backend principal de la app móvil).

**Slogan / concepto:** *"Bluai… sabes qué hacer"* / *"Saber qué hacer, lo cambia todo"*.

---

## 2. Tech Stack

| Capa | Herramienta |
|-|-|
| Framework | Next.js 14.2 (App Router) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS 3 + tokens custom en `tailwind.config.ts` |
| Tipografía | Inter (Google Fonts vía `next/font`) |
| Imágenes | `next/image` con assets locales en `/public/bluai-assets/` |
| Videos | `<video>` HTML5 autoplay/muted/loop, MP4 locales |
| Geolocalización | `/api/region` (edge runtime) → ipapi.co + mapping MX |
| Form contacto | `/api/contact` (edge runtime, stub que valida y loguea) |
| Deploy esperado | Vercel (no confirmado) |

**Comandos:**
```bash
npm run dev      # http://localhost:3000
npm run build    # producción
npm run start    # serve build
```

---

## 3. Estructura de archivos

```
app/
  layout.tsx                    # SEO global, JSON-LD, Header + Footer wrapper
  page.tsx                      # home (concatena las 5 sections)
  robots.ts                     # genera /robots.txt
  sitemap.ts                    # genera /sitemap.xml
  globals.css                   # Tailwind base
  api/
    region/route.ts             # geolocalización IP → región MX
    contact/route.ts            # POST stub del form
  contacto/
    page.tsx                    # form de contacto
    ContactForm.tsx             # client component del form
  situacion-climatica/page.tsx  # contenido del footer
  propuesta-de-valor/page.tsx
  aviso-de-privacidad/page.tsx
  terminos-de-servicio/page.tsx
  kit-de-prensa/page.tsx

components/
  Header.tsx                    # nav + Google Play badge
  HeroSection.tsx               # split-screen + celular interactivo
  StatsSection.tsx              # datos duros + video
  MembershipSection.tsx         # 4 planes
  SaberQueHacer.tsx             # video hero + frase ancla
  CulturaPrevencion.tsx         # 4 tips de prevención
  SocialCTA.tsx                 # 6 íconos sociales
  Footer.tsx                    # 4 columnas + newsletter + copyright
  VideoPlaceholder.tsx          # wrapper de video (mp4 / yt embed / placeholder)
  ContentPage.tsx               # layout shared para páginas de contenido
  SiatechSignature.tsx          # console.log easter egg

lib/
  regions.ts                    # 4 regiones MX + state mapping
  useRegion.ts                  # hook que pega a /api/region

public/bluai-assets/            # todos los assets (imágenes, videos, iconos)
```

---

## 4. Information Architecture (orden del home)

1. **HeroSection** — título principal, slider before/after, celular con 5 cards de beneficios.
2. **StatsSection** — "Familias mexicanas en peligro constante" + 5 stats + video datos duros.
3. **MembershipSection** — "Antes, durante o después, con Bluai sabes qué hacer" + 4 planes.
4. **SaberQueHacer** — frase "Saber qué hacer, lo cambia todo" + video hero.
5. **CulturaPrevencion** — "Cultura Prevención" + botón Menú Selectivo + 4 tips.
6. **SocialCTA** — "¿Quieres aprender más sobre prevención?" + 6 íconos sociales.
7. **Footer** — logo, nav, legal, newsletter, copyright (en `layout.tsx`).

Páginas secundarias (linkeadas desde footer y CTAs):
- `/contacto` — form (Nombre, Email, Motivo dropdown, Mensaje, Privacidad, Enviar).
- `/situacion-climatica`, `/propuesta-de-valor` — contenido informativo.
- `/aviso-de-privacidad`, `/terminos-de-servicio`, `/kit-de-prensa` — legal y prensa.

---

## 5. Identidad visual

### Paleta (en `tailwind.config.ts`)

```
blu             #00BDFF   azul brand principal
blu.deep        #00A0D8   azul oscuro (acentos)
blu.link        #2D5FEB   azul de links
blu.linkAlt     #3C82F6   azul link alterno
blu.teal        #03D4EB   plan Blu Safe
blu.violet      #868BF4   plan Blu Guard
blu.amber       #FFBB00   plan Blu Edu
blu.navy900     #01356D   navy band membresías / footer h4
blu.navy700     #014890   navy band gradient end
blu.softBg      #F5F8FF   fondo de páginas de contenido
blu.blue050     #EFF6FF   bg stat cards azules (legacy, ya no se usa)
blu.blue100     #B8CAFF   bg botón Menú Selectivo

accent.green    #B5FF8D   checkmarks en planes
accent.pink     #FF2A66   (no usado actualmente)

alert           #C00D0D   rojo de impacto (stats, énfasis)
alert.soft      #FFB3B3   (legacy)
alert.danger    #FBD2D2   bg cards rosadas de stats

ink             #000000
ink.muted       #606060   text default en secciones blancas
ink.muted2      #484848   text variant
```

### Gradientes

- `bg-navy-band` → `linear-gradient(180deg, #01356D 0%, #014890 100%)`. Fondo de MembershipSection.
- `bg-mobile-splash` → no usado actualmente.

### Tipografía

- Familia: **Inter** (`var(--font-inter)`).
- Diseño original especifica *Square 721 Bold Extended* para encabezados — no se ha implementado por costo de licencia. Inter Bold/Extrabold cubre el rol.
- Pesos usados: 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold).
- Estilo de títulos: **uppercase**, `tracking-tight`, font-extrabold.

### Border radius custom

```
xs        9px
bl-sm     14px
bl-md     18px    cards hero
bl-lg     25px
card      28px    plan cards
pill      30px    botones
stat      36px    stat cards
hero      52px
alert     59px    botones grandes
```

### Sombras custom

```
card      0 4px 4px rgba(0,0,0,.25)
cardLg    0 4px 4px 2px rgba(0,0,0,.25)
bluGlow   0 4px 28px rgb(123,242,255)   ← highlight del plan Bluai
```

### Tone of voice

- Cálido pero profesional. Mezcla de español formal y coloquial mexicano.
- Frases cortas y directas en titulares ("Protegerlos depende de ti").
- Datos duros sin adornos (200-300 muertes/año, $1B-$5B USD).
- Énfasis en la palabra **Bluai** (sustantivo de marca, capitalizado).

---

## 6. Interacciones clave

### 6.1 Hero · Slider before/after

Es la pieza más distintiva del sitio. Funcionamiento:

- El hero tiene **dos imágenes apiladas**: una capa "destruida" (Otis) abajo, una "bonita" (Acapulco restaurado) arriba clipeada con `clip-path: inset(0 X% 0 0)`.
- En **desktop**, el cursor controla la posición del slider. La imagen "bonita" se revela hasta donde llega el cursor.
- En **mobile**, no hay cursor → el tap sobre cada card mueve el slider a una posición fija.

**Pacto de izquierda/derecha (lógica del cliente):**

| Lado | Cards | Mensaje | Slider position | Resultado visual |
|-|-|-|-|-|
| Izquierda | Mantente a Salvo, Escudo Digital | Problemas (inundaciones, blackout) | 0.22 | Mayor área a la derecha = Otis dominante |
| Centro | IA Empática | Neutral | 0.50 | 50/50 |
| Derecha | Notificaciones, Protección Familiar | Protección (alertas, familia) | 0.78 | Mayor área a la izquierda = bonito dominante |

El cliente fue muy explícito en este pacto. Romperlo equivale a perder la metáfora visual completa.

### 6.2 Hero · Pantalla del celular (swap on hover)

El SVG `telefono.svg` ya trae el splash de Bluai como base64 dentro. Cuando el usuario hace hover/tap sobre una card, se renderiza un overlay (`<Image>`) sobre el área de la pantalla del celular con la captura correspondiente:

| Card | Pantalla |
|-|-|
| (default) | Splash logo Bluai (dentro del SVG) |
| Mantente a Salvo | `mantente-a-salvo.jpg` (mapa de México) |
| Escudo Digital | `escudo-digital.jpg` (Ajustes) |
| IA Empática | `ia-empatica.jpg` (Chat con BlueEye) |
| Notificaciones Geolocalizadas | `pantalla-config.jpg` (Detalles de alerta Huracán Otis) |
| Protección Familiar | `proteccion-familiar.jpg` (Plan Básico familiar) |

El overlay usa `inset(top: 3%, bottom: 3%, left: 6%, right: 6%)` — calibrado a ojo para calzar dentro del marco del SVG.

### 6.3 Geolocalización por IP

El endpoint `app/api/region/route.ts` (edge runtime) detecta la IP del visitante y la pasa por ipapi.co para obtener el state code de México. El mapping `regions.ts` traduce ese state code a una de las 4 zonas Bluai:

| Zona | Estados |
|-|-|
| **noroeste** (Azul) | BC, BCS, Sonora, Chihuahua, Sinaloa, Durango, Nayarit, Jalisco, Colima, Michoacán, Zacatecas, Aguascalientes |
| **noreste** (Rojo) | Coahuila, NL, Tamaulipas, SLP, Guanajuato, Querétaro, Hidalgo, EdoMex, CDMX, Morelos, Puebla, Tlaxcala, Veracruz, Tabasco |
| **sur** (Verde) | Guerrero, Oaxaca, Chiapas |
| **yucatan** (Morado) | Yucatán, Campeche, Quintana Roo |

Cada región define `heroBefore` (bonito) y `heroAfter` (otis), que se usan en el split-screen del hero. También define `secondaryRegion` (la zona "espejo") cuyo `heroBefore` se usa como fondo de CulturaPrevencion → refuerza visualmente que Bluai cubre **todo México** mostrando dos zonas distintas en una misma navegación.

**Default region:** `sur` (mientras llegan los assets oficiales por región, todas usan los mismos placeholders de Acapulco).

### 6.4 MembershipSection · Hover on plan cards

Las 4 cards son del mismo tamaño en estado idle. En hover:
- `translate-y(-2)` (sube 2px)
- `scale-[1.03]` (crece 3%)
- `shadow-2xl` (sombra reforzada)
- Transición 300ms

El plan **Bluai** (gratis, primera card) tiene `shadow-bluGlow` de base como destacado pasivo, sin diferencia de tamaño.

### 6.5 Form de contacto

`/contacto` recibe query param `?motivo=safe|guard|edu|alianzas` que pre-llena el dropdown. Los CTAs de las cards de membresías linkean con esos params (ej: Bluai Safe → `/contacto?motivo=safe`).

---

## 7. Responsive behavior

Breakpoints Tailwind default:
- `sm` 640px
- `md` 768px
- `lg` 1024px
- `xl` 1280px

### Hero

| Viewport | Layout |
|-|-|
| Mobile | 2 columnas: celular izq (44vw, max 260px) + 4 cards stacked compact a la derecha. IA Empática full-width abajo. |
| `lg+` | 3 columnas: cards izq (1fr) + celular center (auto, 210-230px) + cards der (1fr). IA Empática full-width abajo. |

Altura: `min-h-[100dvh]` en mobile (puede crecer), `lg:h-[100dvh]` exacto a viewport en desktop (con `min-h-[760px]` de piso para pantallas chicas).

### Stats

| Viewport | Layout |
|-|-|
| Mobile | Single col: título + párrafo arriba, luego 5 stat cards en grid 2-2-1 (las 2 de arriba pareadas, las 2 del medio pareadas, la 5ª full-width). |
| `lg+` | 2 cols: título + párrafo (col izq), 5 stats en grid 2-2-1 (col der). |

### Membership

| Viewport | Layout |
|-|-|
| Mobile | 1 columna, cards stacked. |
| `sm` | 2 columnas (2×2 grid). |
| `lg+` | 4 columnas (1 fila). |

### Saber qué hacer

| Viewport | Layout |
|-|-|
| Mobile | Stack: video arriba, frase abajo. |
| `lg+` | 2 cols: video izq, frase der (con énfasis rojo en "lo cambia todo"). |

### Cultura Prevención

| Viewport | Layout |
|-|-|
| Mobile | Header centrado (título + botón Menú Selectivo apilados). Cards stacked. |
| `sm+` | Header horizontal (título izq, botón der). Cards en 2 cols. |
| `lg+` | Cards en 4 cols (1 fila). |

### Social CTA

| Viewport | Layout |
|-|-|
| Mobile | Texto arriba, grid 3×2 de íconos compactos abajo (max-width 220px). |
| `lg+` | Texto izq, íconos a la derecha en flex-wrap. |

### Footer

| Viewport | Orden visual |
|-|-|
| Mobile (`order-*`) | Logo → Newsletter → Navegación → Legal |
| `lg+` (`lg:order-*`) | Logo → Navegación → Legal → Newsletter (4 cols) |

---

## 8. Content strategy

### Copy oficial

El cliente entregó un copy doc consolidado. Cuando hubo conflictos entre el Figma y el copy doc, se priorizó el copy doc para texto y el Figma para layout. Los 4 textos que se mantienen del copy doc por encima de lo que mostraba el diseño visual:

1. **Hero título:** "Protegerlos depende de ti" *(Figma decía "PROTEGE LO QUE MÁS QUIERES")*
2. **Plan 1 nombre:** "Bluai" + tagline "PROTECCIÓN PERSONAL · GRATIS" *(Figma decía "Bluai Gratis" + "USO COMUNITARIO")*
3. **Title membresías:** "Antes, durante o después, con Bluai sabes qué hacer" *(Figma decía "La vida continúa, debes estar seguro")*
4. **Newsletter footer:** "Únete a la cultura de prevención" *(Figma decía "Suscríbete a alertas")*

### Datos duros (StatsSection)

5 cards en grid 2-2-1, todas con fondo rosa/rojo y eyebrow `IMPACTO HUMANO` o `IMPACTO ECONÓMICO`:

1. 200-300 · muertes/año relacionadas con huracanes y lluvias
2. 50-150 · muertes por un huracán extremo
3. 3,000 · muertes aproximadamente en la última década
4. $1B-$5B USD · promedio anual
5. *(full width)* Pérdidas hasta por $16B USD · en un solo evento extremo

Fuente: análisis del cliente con base en 400 encuestas + datos del National Hurricane Center, NOAA, NWS.

### Planes (MembershipSection)

| Plan | Tagline | Precio | CTA | Color |
|-|-|-|-|-|
| **Bluai** | PROTECCIÓN PERSONAL · GRATIS | Gratis | Descargar | `bg-blu` (azul cyan, glow) |
| **Bluai Safe** | PROTECCIÓN FAMILIAR | (subscripción) | Suscríbete | `bg-blu-teal` |
| **Blu Guard** | PROTECCIÓN CORPORATIVA | (cotización) | Cotizar | `bg-blu-violet` |
| **Blu Edu** | PROTECCIÓN ESCOLAR · GRATIS | Gratis | Solicita Información | `bg-blu-amber` |

CTAs linkean a `/contacto?motivo=...` excepto el de Bluai gratis (que debería linkear a la descarga real cuando esté disponible — hoy es `#`).

### Cultura de Prevención (4 tips)

Orden definitivo izq→der según diseño final:

| # | Card | Color accent |
|-|-|-|
| 01 | Proteger el Hogar | Azul (`blu-linkAlt`) |
| 02 | Colectar Víveres | Verde (`emerald-500`) |
| 03 | Ubicación de Refugios | Violeta (`violet-600`) |
| 04 | Proteger Documentos | Rojo (`red-500`) |

Cada card tiene "SABER MÁS" como link placeholder. En v2 deberían linkear a subpáginas con 2-3 contenidos por categoría (pendiente de aprobación de SAR/Protección Civil para el material editorial).

### Páginas de contenido del footer

Todas siguen el layout shared `ContentPage` (eyebrow + título + intro + secciones).

- `/situacion-climatica` — datos NOAA/NHC/NWS, panorama global, MX impacto, derrama económica.
- `/propuesta-de-valor` — objetivo, propósito, 7 beneficios.
- `/aviso-de-privacidad` — datos recabados, finalidad, geolocalización, cookies, ARCO.
- `/terminos-de-servicio` — uso, limitaciones, cuentas, IP, ley aplicable MX.
- `/kit-de-prensa` — fact sheet, descripción oficial, pilares tecnológicos, equipo, identidad, contacto.

---

## 9. Estado / Data flow

- **Stateless** en su mayoría. La página renderiza estática (`export const dynamic` no se usa).
- **Cliente:**
  - `useRegion()` (en HeroSection y CulturaPrevencion) hace fetch a `/api/region` al mount, fallback a default region.
  - `HeroSection` mantiene state local: `sliderPosition` (0-1) y `activeScreen` (BenefitKey | null).
  - `ContactForm` mantiene state controlado de campos + status (idle/submitting/success/error).
- **Server:**
  - `/api/region` (edge): lee header `x-forwarded-for`, llama ipapi.co, devuelve `{primary, secondary, detected}`.
  - `/api/contact` (edge): valida payload, loguea, devuelve `{ok: true}`. **Stub — falta backend real.**

---

## 10. Asset inventory

Todo en `/public/bluai-assets/`:

### Hero / regiones
- `acapulco-restored.png` — placeholder bonito
- `imagen-fondo.png` — placeholder destruido (Otis)
- `telefono.svg` — marco del celular con splash Bluai embebido (5.8MB, base64)

### Pantallas del celular (overlays)
- `mantente-a-salvo.jpg` — mapa
- `escudo-digital.jpg` — Ajustes
- `ia-empatica.jpg` — chat
- `pantalla-config.jpg` — Detalles de alerta Huracán Otis (usado para Notificaciones)
- `proteccion-familiar.jpg` — Plan familiar

### Iconos de planes
- `corazon-icono.png` — Bluai
- `estrella-icono.png` — Bluai Safe
- `trespuntos-icono.png` — Blu Guard
- `medalla-icono.png` — Blu Edu

### Iconos de stats
- `agua-icono.png`
- `casa-icono.svg`

### Logos / store
- `logo.svg` — header
- `logo-footer.png` — footer
- `googleplaystore.svg` — header badge

### Iconos sociales (raster)
- `instagram-icono.png`
- `tiktok-icono.png`

*(Facebook, LinkedIn, YouTube, X son SVG inline en `SocialCTA.tsx`.)*

### Videos
- `datos-duros.mp4` (~50MB) — autoplay loop muted en StatsSection.
- `hero.mp4` (~3MB) — autoplay loop muted en SaberQueHacer.

### Convención de nombres
Todos los assets futuros deben entregarse en **kebab-case ASCII** (sin espacios, acentos ni mayúsculas) y formato **PNG/WebP** (no JPG salvo si pesa significativamente menos).

---

## 11. SEO

### Metadata global (`app/layout.tsx`)

- `metadataBase` desde `process.env.NEXT_PUBLIC_SITE_URL` (fallback `https://www.bluai.com`)
- Title template `"%s · Bluai"` para que cada página herede sufijo
- 12 keywords clave (huracanes, SIAT-CT, IA empática, prevención, etc.)
- OpenGraph completo (locale `es_MX`, type website, image, siteName)
- Twitter Card `summary_large_image`
- Robots con instrucciones específicas para Googlebot
- `viewport.themeColor: #01356D`
- Lang del HTML: `es-MX`

### Structured data (JSON-LD)

Inyectado vía `next/script` en `<body>`:
- `Organization` con name, url, logo, description, foundingDate, contactPoint, sameAs
- `WebSite` con name, url, inLanguage, publisher

### Routing SEO

- `app/robots.ts` → genera `/robots.txt`. Allow `/`, disallow `/api/`, sitemap declarado.
- `app/sitemap.ts` → genera `/sitemap.xml`. 7 URLs con `priority` y `changeFrequency`.

### Por página

Todas las páginas exportan `metadata: Metadata` con title y description específicos. El template del layout les antepone " · Bluai".

### Pendiente

- **Favicon real:** hoy `icons` apunta a `logo.svg`. Generar set completo (`favicon.ico`, `apple-touch-icon.png` 180×180, `android-chrome-192/512.png`, `site.webmanifest`).
- **OG image dedicada:** generar PNG 1200×630 con hero + tagline (hoy se usa `logo.svg`, que se ve mal en previews de WhatsApp/Facebook).
- **Verificación Search Console + Analytics:** agregar metas en `metadata.verification` cuando se registren las cuentas.

---

## 12. Pendientes / TODOs

### Bloqueantes para go-live

- [ ] Setear `NEXT_PUBLIC_SITE_URL` en producción con el dominio real (afecta `metadataBase`, JSON-LD, sitemap).
- [ ] **8 imágenes hero finales por región** (4 "bonito" + 4 "otis"). Por ahora todas las regiones usan los placeholders de Acapulco. Update en `lib/regions.ts:18-46`.
- [ ] **Backend real del form de contacto.** Hoy `/api/contact` solo loguea. Definir provider (SES / SendGrid / Resend) y reemplazar `console.info` en `app/api/contact/route.ts`.
- [ ] **Backend del newsletter del footer.** El form solo hace `preventDefault`.
- [ ] **URLs reales de redes sociales.** Hoy las 6 apuntan al canal de YouTube oficial mientras el cliente unifica cuentas. Update en `components/SocialCTA.tsx:11`.
- [ ] **Link de descarga real** del CTA "Descargar" del plan Bluai (hoy `#`).
- [ ] Favicon set completo + OG image dedicada (ver SEO pendiente).

### Mejoras post-launch

- [ ] **Subpáginas de Cultura de Prevención** (v2). Cada uno de los 4 tips ("Proteger el Hogar", "Colectar Víveres", "Ubicación de Refugios", "Proteger Documentos") debería linkear a su propia página con 2-3 piezas de contenido editorial. Pendiente de aprobación de Protección Civil para el material.
- [ ] **Calibración fina del overlay del celular**. Los `inset` (top: 3%, bottom: 3%, left: 6%, right: 6%) están a ojo. Cuando el director de arte entregue las pantallas finales conviene ajustar para que cuadre exacto al marco del SVG.
- [ ] **Internacionalización**. Hoy todo es `es-MX` hardcoded. Si Bluai escala a Latam o sur de USA, considerar `next-intl` o `next-translate`.
- [ ] **Analytics de eventos.** Trackear hover sobre cards, click en planes, submit de form. GA4 o PostHog.
- [ ] **A/B test** del CTA del hero. La interacción es novedosa pero no convierte directo — vale la pena medir vs un CTA más tradicional.
- [ ] **Lighthouse audit.** No corrido formalmente. El hero carga 2 imágenes grandes + un SVG de 5.8MB (telefono.svg con base64) — convertir el SVG a PNG/WebP optimizado bajaría LCP significativamente.

---

## 13. Convenciones del repo

- **Comentarios:** Spanglish, en tercera persona impersonal. Solo se agregan cuando el "por qué" no es obvio del código.
- **Naming:** componentes en `PascalCase`, hooks en `camelCase`, archivos en `PascalCase` para componentes y `camelCase` para utilidades.
- **Tailwind:** utility classes inline. Custom tokens definidos en `tailwind.config.ts`.
- **Branching:** sin convención formal documentada (proyecto chico).
- **Commits:** sin convención formal.

---

## 14. Decisiones polémicas que conviene conocer

1. **El SVG del celular pesa 5.8MB** porque Figma lo exportó con la imagen embebida en base64. Funciona pero es ineficiente. No se ha refactorizado porque el cliente puede mandar nueva versión y se prefiere mantener compatibilidad con el flujo de exports de Figma.

2. **`pantalla-config.jpg`** se llama así porque el archivo original (`Config_.jpg`) lo nombró el director de arte como "configuración", pero el contenido es la pantalla de **Detalles de Alerta** (Huracán Otis). Está mapeado a la card de **Notificaciones Geolocalizadas**.

3. **Dos planes con tagline "PROTECCIÓN FAMILIAR"** en el Figma (Blu Safe y Blu Guard ambos rotulados así) — fue un error del Figma. El copy doc deja claro que **Blu Guard** es PROTECCIÓN CORPORATIVA, y así está en el código. Si en futuras revisiones del Figma sigue apareciendo el error, ignorar.

4. **El video `datos-duros.mp4` pesa ~50MB.** Con autoplay puede afectar Core Web Vitals. Conviene transcodificar a versiones de menor bitrate (`.webm` + fallback `.mp4`) o usar un video provider tipo Mux antes de llegar a producción con tráfico alto.

5. **`/api/region` depende de ipapi.co** (servicio externo, sin contrato). Si se cae, el sitio funciona pero todos los visitantes ven la región default. No es bloqueante porque el resto de la página es estática.

---

## Contacto del equipo

- **Desarrollo:** hi@siatech.mx
- **Cliente:** contacto@bluai.com
