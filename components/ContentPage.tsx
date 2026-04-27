// ContentPage · wrapper compartido para las páginas de contenido del footer.
// Tiene 2 variantes:
//   - "default" (situación climática, propuesta de valor, kit de prensa):
//     título grande con eyebrow, contenido en card blanca redondeada.
//   - "legal" (aviso de privacidad, términos): título centrado en gris,
//     contenido a todo lo ancho con tipografía uppercase.

type Variant = "default" | "legal";

type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  variant?: Variant;
  children: React.ReactNode;
};

export default function ContentPage({
  eyebrow,
  title,
  intro,
  variant = "default",
  children,
}: Props) {
  if (variant === "legal") {
    return (
      <main className="bg-white pb-24 pt-32 sm:pt-40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h1 className="text-center text-3xl font-extrabold uppercase text-ink-muted sm:text-4xl">
            {title}
          </h1>
          {intro ? (
            <p className="mx-auto mt-6 max-w-2xl text-center text-sm uppercase tracking-wide text-ink-muted2 sm:text-base">
              {intro}
            </p>
          ) : null}

          <article className="mt-12 flex flex-col gap-8 text-[13px] leading-relaxed text-black [&_strong]:font-bold sm:text-sm sm:[&_p]:uppercase sm:[&_li]:uppercase [&_p]:uppercase [&_li]:uppercase">
            {children}
          </article>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-blu-softBg pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <header className="text-center">
          {eyebrow ? (
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blu-link">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-4 text-3xl font-extrabold uppercase leading-tight text-blu-navy900 sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {intro ? (
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-muted">
              {intro}
            </p>
          ) : null}
        </header>

        <div className="mt-12 rounded-card bg-white p-6 shadow-cardLg sm:p-10">
          <article className="prose-content text-[15px] leading-relaxed text-ink-muted2">
            {children}
          </article>
        </div>
      </div>
    </main>
  );
}

export function ContentSection({
  title,
  children,
  variant = "default",
}: {
  title: string;
  children: React.ReactNode;
  variant?: Variant;
}) {
  if (variant === "legal") {
    return (
      <section>
        <h2 className="text-sm font-extrabold uppercase tracking-wide text-black sm:text-base">
          {title}
        </h2>
        <div className="mt-3 flex flex-col gap-3">{children}</div>
      </section>
    );
  }

  return (
    <section className="mt-8 first:mt-0">
      <h2 className="text-lg font-bold uppercase tracking-wide text-blu-navy900 sm:text-xl">
        {title}
      </h2>
      <div className="mt-3 flex flex-col gap-3">{children}</div>
    </section>
  );
}
