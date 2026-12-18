import { LINEA_CILINDROS } from "@/lib/constants";
import { SOLUCIONES } from "@/lib/soluciones";

export { LINEA_CILINDROS };

/** Orden de la barra: cilindros, neumática, sensores, instrumentación, control eléctrico, resistencias, mecanizado. */
export const PRIMARY_LINES = [
  { href: "/cilindros-neumaticos", label: LINEA_CILINDROS },
  { href: "/neumatica", label: "Neumática" },
  { href: "/sensores", label: "Sensores" },
  { href: "/instrumentacion", label: "Instrumentación" },
  { href: "/control-electrico", label: "Control eléctrico" },
  { href: "/resistencias-electricas", label: "Resistencias eléctricas" },
  { href: "/mecanizado", label: "Mecanizado de piezas" },
] as const;

/**
 * Fuera de la barra. Válvulas viven en /neumatica. Sellos, en /cilindros-neumaticos.
 * /mecanizado está en la barra como «Mecanizado de piezas»; el H1 de la página sigue siendo «Taller industrial».
 * Instrumentación está en la barra, después de Sensores.
 */
export const SECONDARY_NAV = [
  { href: "/cilindros-hidraulicos", label: "Cilindros hidráulicos" },
  { href: "/servicios", label: "Reparación y reconstrucción" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const TALLER_LINE_LINKS = [
  { href: "/cilindros-neumaticos", label: LINEA_CILINDROS },
  { href: "/cilindros-hidraulicos", label: "Cilindros hidráulicos" },
  { href: "/mecanizado", label: "Mecanizado de piezas" },
] as const;

const PRIMARY_HREFS = new Set<string>(PRIMARY_LINES.map((line) => line.href));

/** Líneas de SOLUCIONES que no están en la barra. Hoy la barra ya las incluye todas. */
export const SUPPLY_LINE_LINKS = SOLUCIONES
  .filter((s) => !PRIMARY_HREFS.has(`/${s.slug}`))
  .map((s) => ({ href: `/${s.slug}`, label: s.name }));

export const LINE_PAGE_LINKS = [
  ...PRIMARY_LINES,
  ...TALLER_LINE_LINKS.filter((line) => !PRIMARY_HREFS.has(line.href)),
  ...SUPPLY_LINE_LINKS,
];
