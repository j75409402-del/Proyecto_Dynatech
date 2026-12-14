import { LINEA_CILINDROS } from "@/lib/constants";
import { SOLUCIONES } from "@/lib/soluciones";

export { LINEA_CILINDROS };

/** Orden de la barra: cilindros, neumática, sensores, control eléctrico, resistencias. */
export const PRIMARY_LINES = [
  { href: "/cilindros-neumaticos", label: LINEA_CILINDROS },
  { href: "/neumatica", label: "Neumática" },
  { href: "/sensores", label: "Sensores" },
  { href: "/control-electrico", label: "Control eléctrico" },
  { href: "/resistencias-electricas", label: "Resistencias eléctricas" },
] as const;

/**
 * Siguen en el sitio, fuera de la barra principal.
 * El taller industrial es /mecanizado: no hay otra página de taller.
 * Instrumentación tiene página (/instrumentacion) y se queda aquí, no en la barra.
 */
export const SECONDARY_NAV = [
  { href: "/instrumentacion", label: "Instrumentación" },
  { href: "/cilindros-hidraulicos", label: "Cilindros hidráulicos" },
  { href: "/mecanizado", label: "Taller industrial" },
  { href: "/servicios", label: "Reparación y reconstrucción" },
  { href: "/valvulas-neumaticas", label: "Válvulas neumáticas" },
  { href: "/sellos-y-componentes", label: "Sellos y componentes" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const TALLER_LINE_LINKS = [
  { href: "/cilindros-neumaticos", label: LINEA_CILINDROS },
  { href: "/cilindros-hidraulicos", label: "Cilindros hidráulicos" },
  { href: "/mecanizado", label: "Taller industrial" },
] as const;

const PRIMARY_HREFS = new Set<string>(PRIMARY_LINES.map((line) => line.href));

/** Líneas con página que no están en la barra (hoy, instrumentación). */
export const SUPPLY_LINE_LINKS = SOLUCIONES
  .filter((s) => !PRIMARY_HREFS.has(`/${s.slug}`))
  .map((s) => ({ href: `/${s.slug}`, label: s.name }));

export const LINE_PAGE_LINKS = [
  ...PRIMARY_LINES,
  ...TALLER_LINE_LINKS.filter((line) => !PRIMARY_HREFS.has(line.href)),
  ...SUPPLY_LINE_LINKS,
];
