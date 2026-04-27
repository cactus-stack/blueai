// División política Bluai: México partido en 4 zonas, basado en el mapa
// oficial del cliente. Cuando un visitante entra por IP a la landing, ve
// el "antes" y el "después" de su zona en el hero, y abajo (en
// CulturaPrevencion) el fondo cambia a la zona "espejo" — así la landing
// cubre todo MX visualmente.

export type RegionId = "noroeste" | "noreste" | "sur" | "yucatan";

export type Region = {
  id: RegionId;
  label: string;
  heroBefore: string;
  heroAfter: string;
  secondaryRegion: RegionId;
};

// Placeholders por región mientras llegan las 8 imágenes finales del
// director de arte (4 "bonito" + 4 "destruido"). Cuando se entreguen,
// solo hay que swap del path en cada `heroBefore`/`heroAfter`.
const PLACEHOLDER_BEFORE = "/bluai-assets/acapulco-restored.png";
const PLACEHOLDER_AFTER = "/bluai-assets/imagen-fondo.png";

export const REGIONS: Record<RegionId, Region> = {
  noroeste: {
    id: "noroeste",
    label: "Noroeste y Occidente",
    heroBefore: PLACEHOLDER_BEFORE,
    heroAfter: PLACEHOLDER_AFTER,
    secondaryRegion: "yucatan",
  },
  noreste: {
    id: "noreste",
    label: "Noreste, Centro y Este",
    heroBefore: PLACEHOLDER_BEFORE,
    heroAfter: PLACEHOLDER_AFTER,
    secondaryRegion: "noroeste",
  },
  sur: {
    id: "sur",
    label: "Sur (Pacífico)",
    heroBefore: "/bluai-assets/acapulco-restored.png",
    heroAfter: "/bluai-assets/imagen-fondo.png",
    secondaryRegion: "yucatan",
  },
  yucatan: {
    id: "yucatan",
    label: "Península de Yucatán",
    heroBefore: PLACEHOLDER_BEFORE,
    heroAfter: PLACEHOLDER_AFTER,
    secondaryRegion: "sur",
  },
};

export const DEFAULT_REGION: RegionId = "sur";

// Mapeo oficial de estados → región (división política Bluai).
const MX_REGION_MAP: Record<string, RegionId> = {
  // Azul · Noroeste y Occidente
  BCN: "noroeste",
  BCS: "noroeste",
  SON: "noroeste",
  CHH: "noroeste",
  SIN: "noroeste",
  DUR: "noroeste",
  NAY: "noroeste",
  JAL: "noroeste",
  COL: "noroeste",
  MIC: "noroeste",
  ZAC: "noroeste",
  AGU: "noroeste",
  // Rojo · Noreste, Centro y Este
  COA: "noreste",
  NLE: "noreste",
  TAM: "noreste",
  SLP: "noreste",
  GUA: "noreste",
  QUE: "noreste",
  HID: "noreste",
  MEX: "noreste",
  CMX: "noreste",
  MOR: "noreste",
  PUE: "noreste",
  TLA: "noreste",
  VER: "noreste",
  TAB: "noreste",
  // Verde · Sur (Pacífico)
  GRO: "sur",
  OAX: "sur",
  CHP: "sur",
  // Morado · Península de Yucatán
  YUC: "yucatan",
  CAM: "yucatan",
  ROO: "yucatan",
};

export function regionFromMxCode(code?: string | null): RegionId | null {
  if (!code) return null;
  return MX_REGION_MAP[code.toUpperCase()] ?? null;
}
