import { NAV } from "@/lib/constants";
import { solucionesEn } from "@/lib/i18n/lines-en";
import { toEnglish } from "@/lib/i18n/paths";
import { SOLUCIONES } from "@/lib/soluciones";

export type SearchEntry = {
  title: string;
  href: string;
  group: string;
  hint: string;
};

/** Índice estático: líneas, familias y taller. Sin productos inventados. */
export function buildSearchIndex(locale: "es" | "en" = "es"): SearchEntry[] {
  if (locale === "en") return buildEnglishIndex();
  const lines: SearchEntry[] = SOLUCIONES.map((s) => ({
    title: s.name,
    href: `/${s.slug}`,
    group: "Líneas",
    hint: s.short,
  }));
  const families: SearchEntry[] = SOLUCIONES.flatMap((s) =>
    s.subcategorias.map((sub) => ({
      title: sub.title,
      href: sub.href ?? `/${s.slug}#${sub.id}`,
      group: s.name,
      hint: (sub.ejemplos ?? []).slice(0, 3).join(" · ") || sub.desc,
    })),
  );
  const taller: SearchEntry[] = [...NAV.cilindros, ...NAV.especialidades].map((item) => ({
    title: item.label,
    href: item.href,
    group: "Servicios",
    hint: "",
  }));
  return [
    { title: "Catálogo", href: "/catalogo", group: "Líneas", hint: "Todas las categorías" },
    { title: "Breakers", href: "/breakers", group: "Control eléctrico", hint: "Riel DIN, caja moldeada y panel" },
    { title: "Aplicaciones", href: "/aplicaciones", group: "Empresa", hint: "Dónde se usan" },
    ...lines,
    ...families,
    ...taller,
  ];
}

export function filterSearch(query: string, entries: SearchEntry[], locale: "es" | "en" = "es"): SearchEntry[] {
  const q = query.trim().toLocaleLowerCase(locale === "en" ? "en" : "es");
  if (q.length < 2) return [];
  return entries
    .filter((e) => `${e.title} ${e.group} ${e.hint}`.toLocaleLowerCase(locale === "en" ? "en" : "es").includes(q))
    .slice(0, 8);
}

function buildEnglishIndex(): SearchEntry[] {
  const lines = solucionesEn();
  const lineEntries: SearchEntry[] = lines.map((s) => ({
    title: s.name,
    href: toEnglish(`/${s.slug}`),
    group: "Lines",
    hint: s.short,
  }));
  const families: SearchEntry[] = lines.flatMap((s) =>
    s.subcategorias.map((sub) => ({
      title: sub.title,
      href: sub.href ?? `${toEnglish(`/${s.slug}`)}#${sub.id}`,
      group: s.name,
      hint: (sub.ejemplos ?? []).slice(0, 3).join(" · ") || sub.desc,
    })),
  );
  const taller: SearchEntry[] = [
    { title: "Cylinder repair", href: "/en/services", group: "Services", hint: "Repair and rebuild" },
    { title: "Custom pneumatic cylinders", href: "/en/pneumatic-cylinders", group: "Services", hint: "Standard and custom-made" },
    { title: "Hydraulic cylinders", href: "/en/hydraulic-cylinders", group: "Services", hint: "Repair and fabrication" },
    { title: "Industrial machine shop", href: "/en/industrial-machine-shop", group: "Services", hint: "Lathe and milling machine" },
    { title: "Pneumatic valves", href: "/en/pneumatic-valves", group: "Services", hint: "Directional and solenoid" },
    { title: "Seals and components", href: "/en/seals-and-components", group: "Services", hint: "Seal kits and rods" },
  ];
  return [
    { title: "Catalog", href: "/en/catalog", group: "Lines", hint: "All categories" },
    { title: "Circuit breakers", href: "/en/circuit-breakers", group: "Electrical control", hint: "DIN rail, molded case and panel" },
    { title: "Applications", href: "/en/applications", group: "Company", hint: "Where they are used" },
    ...lineEntries,
    ...families,
    ...taller,
  ];
}
