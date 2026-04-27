"use client";

// ContactForm · form controlado que postea a /api/contact.
// Pre-llena el dropdown de motivo si llega ?motivo=safe|guard|edu|alianzas
// (los CTAs de las cards de membresía linkean con esos query params).
// El backend todavía es stub — pendiente cablear SES / SendGrid / Resend.

import Link from "next/link";
import { useEffect, useState } from "react";

type Motivo = { value: string; label: string };

type Props = { motivos: Motivo[] };

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm({ motivos }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [motivo, setMotivo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [privacidad, setPrivacidad] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const m = params.get("motivo");
    if (m && motivos.some((x) => x.value === m)) setMotivo(m);
  }, [motivos]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!privacidad) {
      setErrorMsg("Necesitas aceptar el aviso de privacidad para continuar.");
      return;
    }
    setStatus("submitting");
    setErrorMsg(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, motivo, mensaje, privacidad }),
      });
      if (!res.ok) throw new Error(`http_${res.status}`);
      setStatus("success");
      setName("");
      setEmail("");
      setMotivo("");
      setMensaje("");
      setPrivacidad(false);
    } catch {
      setStatus("error");
      setErrorMsg(
        "No pudimos enviar tu mensaje. Intenta nuevamente en unos minutos."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-card bg-blu-softBg p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-green/30">
          <svg
            className="h-8 w-8 text-blu-navy900"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mt-5 text-2xl font-bold text-blu-navy900">¡Mensaje enviado!</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink-muted">
          Gracias por escribirnos. Un miembro del equipo Bluai te contactará en
          breve al correo que registraste.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-pill border border-blu-navy900 px-6 py-2 text-sm font-bold uppercase tracking-wider text-blu-navy900 transition hover:bg-blu-navy900 hover:text-white"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <Field label="Nombre Completo:" htmlFor="name">
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-ink focus:border-blu focus:bg-white focus:outline-none"
        />
      </Field>

      <Field label="Correo Electrónico:" htmlFor="email">
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-ink focus:border-blu focus:bg-white focus:outline-none"
        />
      </Field>

      <Field label="Motivo de contacto:" htmlFor="motivo">
        <select
          id="motivo"
          required
          value={motivo}
          onChange={(e) => setMotivo(e.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-ink focus:border-blu focus:bg-white focus:outline-none"
        >
          <option value="" disabled>
            Selecciona una opción
          </option>
          {motivos.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Mensaje:" htmlFor="mensaje">
        <textarea
          id="mensaje"
          required
          rows={5}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-ink focus:border-blu focus:bg-white focus:outline-none"
        />
      </Field>

      <label className="flex items-start gap-3 text-sm text-ink-muted">
        <input
          type="checkbox"
          checked={privacidad}
          onChange={(e) => setPrivacidad(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-blu focus:ring-blu"
        />
        <span>
          He leído y acepto el{" "}
          <Link
            href="/aviso-de-privacidad"
            className="font-semibold text-blu-link underline"
          >
            Aviso de Privacidad
          </Link>
          .
        </span>
      </label>

      {errorMsg ? (
        <p className="rounded-md bg-alert-danger px-4 py-3 text-sm text-alert">
          {errorMsg}
        </p>
      ) : null}

      <div className="flex justify-center sm:justify-start">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-pill bg-blu px-12 py-4 text-base font-bold uppercase tracking-wider text-white transition hover:bg-blu-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Enviando…" : "Enviar mensaje"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="text-sm font-bold text-ink-muted"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
