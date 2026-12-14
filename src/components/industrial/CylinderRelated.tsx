import { Cog } from "lucide-react";
import { RelatedGrid, type RelatedItem } from "@/components/page/Blocks";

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

export function CylinderRelated({ current, limit = 3 }: { current: string; limit?: number }) {
  const items = PAGES.filter((p) => p.href !== current).slice(0, limit);
  return <RelatedGrid kicker="Relacionado" title="Más sobre cilindros" id="cilindros-relacionado" items={items} />;
}
