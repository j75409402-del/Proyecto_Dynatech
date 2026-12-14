import { Cog } from "lucide-react";
import { RelatedGrid, type RelatedItem } from "@/components/page/Blocks";
import { toEnglish } from "@/lib/i18n/paths";

/**
 * Enlazado interno entre las páginas de cilindros (AP-007 / WEB-010). Cada página se excluye a sí misma.
 * Reparación: foto ya en el repo, cilindro neumático en el banco con sellos y vástago.
 * No usar las fotos azules de antes/después del cilindro ISO 32 mm.
 * Hidráulicos: foto de cilindro hidráulico de doble efecto (`cilindro-hidraulico.webp`).
 */
const PAGES: RelatedItem[] = [
  { href: "/cilindros-neumaticos", title: "Cilindros neumáticos a la medida", desc: "Tipos de cilindro y fabricación bajo plano, muestra o medidas.", image: "/products/cilindros-neumaticos.jpg", label: "Ver tipos de cilindro" },
  { href: "/servicios", title: "Reparación y reconstrucción", desc: "Cambio de sellos, vástagos y componentes.", image: "/cilindros/taller-reparando.jpg", imageAlt: "Cilindro neumático en el banco del taller, con sellos y vástago a un lado", label: "Ver reparación y reconstrucción" },
  { href: "/sellos-y-componentes", title: "Sellos y componentes", desc: "Kits de sellos, vástagos y piezas para tu cilindro.", image: "/products/kit-sello-cilindro-neumatico.jpg", label: "Ver sellos y componentes" },
  { href: "/cilindros-hidraulicos", title: "Cilindros hidráulicos", desc: "Fabricación y reparación de cilindros hidráulicos.", image: "/products/cilindro-hidraulico.webp", imageAlt: "Cilindro hidráulico de doble efecto", label: "Ver cilindros hidráulicos" },
  { href: "/mecanizado", title: "Taller industrial", desc: "Torno y fresadora. Plano o muestra.", icon: Cog, label: "Ver taller industrial" },
];

const PAGES_EN: RelatedItem[] = [
  { href: "/en/pneumatic-cylinders", title: "Custom pneumatic cylinders", desc: "Cylinder types, and fabrication from a drawing, a sample or measurements.", image: "/products/cilindros-neumaticos.jpg", label: "View cylinder types" },
  { href: "/en/services", title: "Cylinder repair", desc: "Seal replacement, rods and components.", image: "/cilindros/taller-reparando.jpg", imageAlt: "Pneumatic cylinder on the shop bench, with seals and a rod beside it", label: "View cylinder repair" },
  { href: "/en/seals-and-components", title: "Seals and components", desc: "Seal kits, rods and parts for your cylinder.", image: "/products/kit-sello-cilindro-neumatico.jpg", label: "View seals and components" },
  { href: "/en/hydraulic-cylinders", title: "Hydraulic cylinders", desc: "Fabrication and repair of hydraulic cylinders.", image: "/products/cilindro-hidraulico.webp", imageAlt: "Double-acting hydraulic cylinder", label: "View hydraulic cylinders" },
  { href: "/en/industrial-machine-shop", title: "Industrial machine shop", desc: "Parts from a drawing or a sample.", icon: Cog, label: "View the machine shop" },
];

export function CylinderRelated({ current, limit = 3, locale = "es" }: { current: string; limit?: number; locale?: "es" | "en" }) {
  const pages = locale === "en" ? PAGES_EN : PAGES;
  const key = locale === "en" ? toEnglish(current) : current;
  const items = pages.filter((p) => p.href !== key && p.href !== current).slice(0, limit);
  return <RelatedGrid kicker={locale === "en" ? "Related" : "Relacionado"} title={locale === "en" ? "More about cylinders" : "Más sobre cilindros"} id="cilindros-relacionado" items={items} />;
}
