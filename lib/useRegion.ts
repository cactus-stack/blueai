"use client";

// Hook que pega al endpoint /api/region (server-side) para detectar por IP
// qué zona de México le toca al visitante. Si falla o el visitante no es
// de MX, cae silenciosamente a la región default — la landing tiene que
// renderizar sí o sí, sin bloqueos por geolocalización.

import { useEffect, useState } from "react";
import { DEFAULT_REGION, REGIONS, type Region } from "./regions";

type RegionPair = { primary: Region; secondary: Region; detected: boolean };

const FALLBACK: RegionPair = {
  primary: REGIONS[DEFAULT_REGION],
  secondary: REGIONS[REGIONS[DEFAULT_REGION].secondaryRegion],
  detected: false,
};

export function useRegion(): RegionPair {
  const [state, setState] = useState<RegionPair>(FALLBACK);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/region")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: RegionPair | null) => {
        if (!cancelled && data) setState(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
