import type { Metadata } from "next";
import Link from "next/link";
import { CatalogBoard, type CatalogTile } from "@/components/catalog/CatalogBoard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { QuoteCTA, quoteHref } from "@/components/cta/QuoteCTA";
import { PhotoCredits } from "@/components/page/PhotoCredits";
import { SOLO_SUMINISTRO_EN, gruposEn, solucionesEn } from "@/lib/i18n/lines-en";
import { toEnglish } from "@/lib/i18n/paths";
import { englishMetadata } from "@/lib/seo";
import { SOLUCIONES, type Solucion, type Subcategoria } from "@/lib/soluciones";
import { whatsappGeneral, whatsappService } from "@/lib/whatsapp";

const title = "Industrial catalog in Santo Domingo";
const description = "Pneumatics, industrial control, automation, instrumentation, heating elements and thermocouples by quote in Santo Domingo. Quote on WhatsApp.";

export const metadata: Metadata = englishMetadata(title, description, "/catalogo", "/banners/neumatica-industrial-conectores.webp");

function productos(s: Solucion): Subcategoria[] {
  return s.subcategorias.filter((sub) => {
    if (!sub.href) return true;
    const path = sub.href.split("#")[0];
    if (path.startsWith("/en/services") || path.startsWith("/servicios")) return false;
    return !SOLUCIONES.some((o) => toEnglish(`/${o.slug}`) === path && o.slug !== s.slug);
  });
}

export default function EnglishCatalogPage() {
  const lines = solucionesEn();
  const usadas = new Set<string>();
  const tiles: CatalogTile[] = lines.flatMap((s) =>
    productos(s).map((sub) => {
      const image = sub.image && !usadas.has(sub.image) ? sub.image : undefined;
      if (image) usadas.add(image);
      const href = sub.href ?? `${toEnglish(`/${s.slug}`)}#${sub.id}`;
      const quote = s.slug === "neumatica" ? whatsappService("componente", sub.title, "en") : quoteHref(sub.title, s.name, "en");
      return { id: `${s.slug}-${sub.id}`, category: s.slug, title: sub.title, fact: sub.desc, image, alt: image ? sub.imageAlt : undefined, quote, href };
    }),
  );
  const sides = lines.map((s) => ({ id: s.slug, label: s.name }));

  return (
    <>
      <header className="catalog-top">
        <div className="container-max">
          <Breadcrumbs items={[{ label: "Catalog" }]} home={{ label: "Home", href: "/en" }} />
          <h1>Catalog</h1>
          <p>Choose a category and quote on WhatsApp.</p>
          <a href={whatsappGeneral("en")} target="_blank" rel="noopener" className="btn-primary min-h-12 px-6">Quote on WhatsApp</a>
        </div>
      </header>
      <div className="container-max catalog-body">
        <CatalogBoard sides={sides} tiles={tiles} heading="Families" labels={{ filter: "Filter by category", categories: "Categories", all: "All", quote: "Quote on WhatsApp" }} />
        <p className="scope-note catalog-scope">{SOLO_SUMINISTRO_EN} <Link href="/en/electrical-control">Control</Link>, <Link href="/en/sensors">sensors</Link> and <Link href="/en/instrumentation">instrumentation</Link>.</p>
        <PhotoCredits items={lines.flatMap((s) => productos(s))} locale="en" />
        <p className="sr-only">{gruposEn().map((g) => g.title).join(", ")}</p>
      </div>
      <QuoteCTA locale="en" eyebrow="Catalog" title="Don't see the part?" text="Part number, photo or nameplate." whatsappHref={whatsappService("foto", undefined, "en")} />
    </>
  );
}
