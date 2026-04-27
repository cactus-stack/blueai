// /api/contact · stub que valida y loguea.
// TODO: cuando se defina el provider (SES / SendGrid / Resend) reemplazar
// el console.info por la llamada real. La validación se mantiene tal cual.

import { NextResponse } from "next/server";

export const runtime = "edge";

type Payload = {
  name?: string;
  email?: string;
  motivo?: string;
  mensaje?: string;
  privacidad?: boolean;
};

export async function POST(req: Request) {
  let body: Payload = {};
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  if (!body.name || !body.email || !body.motivo || !body.mensaje) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  if (!body.privacidad) {
    return NextResponse.json({ error: "privacy_required" }, { status: 400 });
  }

  // TODO: enviar a backend real (SES / Sendgrid / etc) cuando Iván confirme.
  // Por ahora se loguea y se devuelve OK.
  console.info("[contacto]", body);

  return NextResponse.json({ ok: true });
}
