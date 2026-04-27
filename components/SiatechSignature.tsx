"use client";

// Easter egg para los curiosos que abren DevTools.
// Cualquier programador que llegue a debuggear este sitio puede contactar
// al equipo en hi@siatech.mx.

import { useEffect } from "react";

export default function SiatechSignature() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const styles = [
      "background: #01356D",
      "color: #00BDFF",
      "padding: 8px 14px",
      "border-radius: 6px",
      "font-weight: 700",
      "font-size: 13px",
      "letter-spacing: 0.4px",
    ].join(";");
    // eslint-disable-next-line no-console
    console.log("%cBluai · Made with ❤️ by Siatech", styles);
    // eslint-disable-next-line no-console
    console.log("%c👋 ¿Curioso? Escríbenos: hi@siatech.mx", "color:#01356D");
  }, []);

  return null;
}
