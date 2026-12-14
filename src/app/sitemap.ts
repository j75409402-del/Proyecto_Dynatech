import type { MetadataRoute } from "next";
import { CANONICAL_ORIGIN } from "@/lib/constants";
import { toEnglish } from "@/lib/i18n/paths";
import { SERVICIOS_ADICIONALES } from "@/lib/servicios";
import { SOLUCIONES } from "@/lib/soluciones";

/**
 * Páginas públicas reales. Fuera del sitemap:
 * - /garantias y /devoluciones: borrador legal corto, con noindex.
 * - /cotizacion, /cotizacion/correo y /correo: redirecciones.
 * - /gabinetes-electricos: 301 a /control-electrico (línea retirada; no indexar).
 * - /catalogo: 301 a /. /en/catalog: 301 a /en. Ninguno entra al sitemap.
 * - /admin: bloqueado en robots.ts.
 * /mecanizado sigue: es la página de taller industrial (torno y fresadora). No hay otra URL de taller.
 */
const UPDATED = new Date("2026-12-14");

function absolute(path: string) {
  return path === "/" ? CANONICAL_ORIGIN : `${CANONICAL_ORIGIN}${path}`;
}

function entry(
  path: string,
  priority: number,
  changeFrequency: "monthly" | "yearly" = "monthly",
): MetadataRoute.Sitemap[number] {
  const enPath = toEnglish(path);
  const languages = {
    "es-DO": absolute(path),
    en: absolute(enPath),
    "x-default": absolute(path),
  };
  return {
    // La home no lleva barra final: coincide con el canonical que emite Next.
    url: absolute(path),
    lastModified: UPDATED,
    changeFrequency,
    priority,
    alternates: { languages },
  };
}

function englishEntry(
  esPath: string,
  priority: number,
  changeFrequency: "monthly" | "yearly" = "monthly",
): MetadataRoute.Sitemap[number] {
  const enPath = toEnglish(esPath);
  return {
    url: absolute(enPath),
    lastModified: new Date("2026-12-11"),
    changeFrequency,
    priority,
    alternates: {
      languages: {
        "es-DO": absolute(esPath),
        en: absolute(enPath),
        "x-default": absolute(esPath),
      },
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const spanish: MetadataRoute.Sitemap = [
    entry("/", 1),
    entry("/cilindros-neumaticos", 1),
    entry("/sensores", 0.9),
    entry("/control-electrico", 0.9),
    entry("/resistencias-electricas", 0.9),
    ...SERVICIOS_ADICIONALES.map((s) => entry(`/${s.slug}`, 0.6)),
    ...SOLUCIONES.filter((s) => !["sensores", "control-electrico", "resistencias-electricas"].includes(s.slug)).map((s) => entry(`/${s.slug}`, 0.7)),
    entry("/breakers", 0.8),
    entry("/valvulas-neumaticas", 0.8),
    entry("/servicios", 0.6),
    entry("/sellos-y-componentes", 0.7),
    entry("/aplicaciones", 0.5),
    entry("/nosotros", 0.5, "yearly"),
    entry("/contacto", 0.5, "yearly"),
    entry("/privacidad", 0.2, "yearly"),
    entry("/terminos", 0.2, "yearly"),
  ];
  const paths = [
    ["/", 1, "monthly"],
    ["/cilindros-neumaticos", 1, "monthly"],
    ...SERVICIOS_ADICIONALES.map((s) => [`/${s.slug}`, 0.8, "monthly"] as const),
    ...SOLUCIONES.map((s) => [`/${s.slug}`, 0.7, "monthly"] as const),
    ["/breakers", 0.8, "monthly"],
    ["/valvulas-neumaticas", 0.8, "monthly"],
    ["/servicios", 0.9, "monthly"],
    ["/sellos-y-componentes", 0.9, "monthly"],
    ["/aplicaciones", 0.6, "monthly"],
    ["/nosotros", 0.5, "yearly"],
    ["/contacto", 0.5, "yearly"],
    ["/privacidad", 0.2, "yearly"],
    ["/terminos", 0.2, "yearly"],
  ] as const;
  return [
    ...spanish,
    ...paths.map(([path, priority, freq]) => englishEntry(path, priority, freq)),
  ];
}
