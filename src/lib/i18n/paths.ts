import type { Metadata } from "next";

/** Spanish path → English path. Spanish URLs do not move. */
export const ROUTE_PAIRS = [
  ["/", "/en"],
  ["/cilindros-neumaticos", "/en/pneumatic-cylinders"],
  ["/neumatica", "/en/pneumatics"],
  ["/control-electrico", "/en/electrical-control"],
  ["/sensores", "/en/sensors"],
  ["/instrumentacion", "/en/instrumentation"],
  ["/resistencias-electricas", "/en/electric-heating-elements"],
  ["/servicios", "/en/services"],
  ["/cilindros-hidraulicos", "/en/hydraulic-cylinders"],
  ["/mecanizado", "/en/industrial-machine-shop"],
  ["/contacto", "/en/contact"],
  ["/nosotros", "/en/about"],
  ["/sellos-y-componentes", "/en/seals-and-components"],
  ["/valvulas-neumaticas", "/en/pneumatic-valves"],
  ["/catalogo", "/en/catalog"],
  ["/aplicaciones", "/en/applications"],
  ["/breakers", "/en/circuit-breakers"],
  ["/privacidad", "/en/privacy"],
  ["/terminos", "/en/terms"],
  ["/garantias", "/en/warranty"],
  ["/devoluciones", "/en/returns"],
] as const;

export type Locale = "es" | "en";

const ES_TO_EN = new Map<string, string>(ROUTE_PAIRS);
const EN_TO_ES = new Map<string, string>(ROUTE_PAIRS.map(([es, en]) => [en, es]));

export function normalizePath(path: string) {
  const bare = (path.split("?")[0] ?? "/").split("#")[0] ?? "/";
  if (bare.length > 1 && bare.endsWith("/")) return bare.slice(0, -1);
  return bare || "/";
}

function hashOf(path: string) {
  const i = path.indexOf("#");
  return i >= 0 ? path.slice(i) : "";
}

export function isEnglishPath(path: string) {
  const p = normalizePath(path);
  return p === "/en" || p.startsWith("/en/");
}

export function localeFromPath(path: string): Locale {
  return isEnglishPath(path) ? "en" : "es";
}

/** Equivalent path in English. Unknown public paths fall back to the English home. */
export function toEnglish(path: string) {
  const hash = hashOf(path);
  const p = normalizePath(path);
  if (isEnglishPath(p)) return p + hash;
  return (ES_TO_EN.get(p) ?? "/en") + hash;
}

/** Equivalent path in Spanish. Unknown English paths fall back to the Spanish home. */
export function toSpanish(path: string) {
  const hash = hashOf(path);
  const p = normalizePath(path);
  if (!isEnglishPath(p)) return p + hash;
  return (EN_TO_ES.get(p) ?? "/") + hash;
}

export function languageAlternates(esPath: string, current: Locale): Metadata["alternates"] {
  const enPath = toEnglish(esPath);
  return {
    canonical: current === "en" ? enPath : esPath,
    languages: {
      "es-DO": esPath,
      en: enPath,
      "x-default": esPath,
    },
  };
}

/** hreflang for an existing Spanish page. Canonical stays the Spanish URL. */
export function alternatesFor(esPath: string): Metadata["alternates"] {
  return languageAlternates(esPath, "es");
}
