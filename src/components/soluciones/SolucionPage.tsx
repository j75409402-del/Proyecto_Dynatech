import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { QuoteCTA, quoteHref } from "@/components/cta/QuoteCTA";
import { PageHero } from "@/components/page/PageHero";
import { shortHours } from "@/components/page/TrustStrip";
import { Band, SectionHead, QuoteChecklist, RelatedGrid, CheckList } from "@/components/page/Blocks";
import { CatalogBoard } from "@/components/catalog/CatalogBoard";
import { CONTACT, SITE } from "@/lib/constants";
import { AREA_SERVED_RD, AREA_SERVED_RD_EN } from "@/lib/seo";
import { FaqBlock, landingFaqs, type Faq } from "@/components/page/FaqBlock";
import { PhotoCredits } from "@/components/page/PhotoCredits";
import { SOLUCIONES, DATOS_PARA_COTIZAR, GRUPOS_SUMINISTRO, SOLO_SUMINISTRO, fotoLibre, type Solucion } from "@/lib/soluciones";
import { ENVIO_FAQ_EN, HOURS_EN } from "@/lib/i18n/copy";
import { datosEn, gruposEn, SOLO_SUMINISTRO_EN, solucionesEn, solucionEn } from "@/lib/i18n/lines-en";
import { toEnglish } from "@/lib/i18n/paths";
import { whatsappService, whatsappSolucion } from "@/lib/whatsapp";

type Props = {
  solucion: Solucion;
  /** Bloque opcional entre el hero y el catálogo (ej. cilindros y válvulas en Neumática). */
  destacado?: ReactNode;
  /** Sustituye el H1 de la plantilla sin cambiar el nombre de la línea en el menú. */
  headline?: ReactNode;
  /** Nombre del Service en JSON-LD cuando el H1 no es el título de búsqueda. */
  schemaName?: string;
  /** Sustituye el párrafo del hero. */
  lead?: ReactNode;
  /** Sustituye las preguntas genéricas de la plantilla. */
  faqItems?: Faq[];
  /** Sustituye la foto del hero sin cambiar la imagen de la línea en el resto del sitio. */
  heroImage?: { src: string; alt: string; fit?: "cover" | "contain" };
  locale?: "es" | "en";
};

/**
 * Plantilla de línea: hero → familias en grilla (anclas #<subcategoría>) → datos → aplicaciones.
 * Sin SKUs, precios, inventario ni marcas representadas.
 */
export function SolucionPage({ solucion: source, destacado, headline, lead, faqItems, heroImage, schemaName, locale = "es" }: Props) {
  const en = locale === "en";
  const s = en ? solucionEn(source.slug) : source;
  const catalog = en ? solucionesEn() : SOLUCIONES;
  const groups = en ? gruposEn() : GRUPOS_SUMINISTRO;
  const otras = catalog.filter((x) => x.slug !== s.slug);
  const pagePath = en ? toEnglish(`/${s.slug}`) : `/${s.slug}`;
  const lang = en ? "en" as const : undefined;
  // Neumática (especialidad): mensaje «busco un componente neumático… código o foto» y medición
  // como componente_neumatico. Las demás líneas mantienen su mensaje por línea.
  const neumatica = s.slug === "neumatica";
  const lineQuote = neumatica ? whatsappService("componente", undefined, lang) : whatsappSolucion(s.name, lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: schemaName ?? s.title,
    serviceType: s.name,
    description: s.metaDescription,
    url: `${SITE.url}${pagePath}`,
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: en ? AREA_SERVED_RD_EN : AREA_SERVED_RD,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: s.title,
      itemListElement: s.subcategorias.map((sub) => ({
        "@type": "OfferCatalog",
        name: sub.title,
        url: `${SITE.url}${sub.href ?? `${pagePath}#${sub.id}`}`,
      })),
    },
  };

  const usadas = new Set<string>([s.image]);
  const tiles = s.subcategorias.map((sub) => {
    const image = sub.image && !usadas.has(sub.image) ? sub.image : undefined;
    if (image) usadas.add(image);
    const quote = neumatica ? whatsappService("componente", sub.title, lang) : quoteHref(sub.title, s.name, lang);
    return {
      id: sub.id,
      category: s.slug,
      title: sub.title,
      fact: sub.desc,
      image,
      alt: image ? sub.imageAlt : undefined,
      quote,
      href: sub.href ?? `${pagePath}#${sub.id}`,
    };
  });
  const sides = catalog.map((o) => ({ id: o.slug, label: o.name, href: en ? toEnglish(`/${o.slug}`) : `/${o.slug}` }));

  const datos = [...(en ? datosEn(s.slug) : (DATOS_PARA_COTIZAR[s.slug] ?? [])).map((t) => ({ title: t })), { title: en ? "Quantity and delivery city" : "Cantidad y ciudad de entrega" }];

  const faqs = faqItems ?? (en
    ? [
        { q: `How do I quote ${s.name.toLowerCase()}?`, a: "On WhatsApp. Attach a photo, a part number or a drawing." },
        { q: "What details?", a: `${datos.map((d) => d.title).join("; ")}. A photo or a reference is enough.` },
        { q: "Free zones?", a: "Yes. Private companies and free zones." },
        ENVIO_FAQ_EN,
        { q: "Where are you, and what are your hours?", a: `At ${CONTACT.address}. Hours: ${HOURS_EN.replace(/ · /g, " ")}.` },
      ]
    : landingFaqs({ name: s.name, datos: datos.map((d) => d.title), address: CONTACT.address, hours: CONTACT.hours }));

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        crumbs={[{ label: s.name }]}
        kicker={`${en ? "Industrial supply" : "Suministro industrial"} · ${groups.find((g) => g.id === s.grupo)?.title ?? s.name}`}
        title={headline ?? s.title}
        lead={lead ?? <p>{s.description}</p>}
        quoteHref={neumatica ? lineQuote : quoteHref(s.name, s.name, lang)}
        secondary={{ href: "#catalogo", label: en ? "View families" : "Ver familias" }}
        note={en ? "Part number, photo or drawing." : "Código, foto o plano."}
        image={heroImage ?? { src: s.image, alt: s.imageAlt }}
        trust="lineas"
        locale={locale}
      />

      {destacado}

      <Band tone="light" id="catalogo" labelledBy="catalogo-titulo">
        <SectionHead
          kicker={en ? "Line families" : "Familias de la línea"}
          id="catalogo-titulo"
          title={en ? "Families" : "Familias"}
        />
        {s.soloSuministro && (
          <p className="scope-note mb-6"><Info className="h-4 w-4 shrink-0" aria-hidden="true" /><span>{en ? `On this line, ${SOLO_SUMINISTRO_EN}` : `En esta línea ${SOLO_SUMINISTRO}`}</span></p>
        )}
        <CatalogBoard sides={sides} tiles={tiles} current={s.slug} heading={s.name} labels={en ? { filter: "Filter by category", categories: "Categories", all: "All", quote: "Quote on WhatsApp" } : undefined} />
        <PhotoCredits items={s.subcategorias} locale={locale} />
      </Band>

      <QuoteChecklist
        kicker={en ? "To quote" : "Para cotizar"}
        title={en ? "What to send" : "Qué enviar"}
        intro={en ? "A photo or a reference is enough." : "Con foto o referencia basta."}
        items={datos}
        quoteHref={lineQuote}
        quoteLabel={en ? "Quote on WhatsApp" : undefined}
        note={en ? `WhatsApp hours: ${shortHours(HOURS_EN)}.` : `Atención por WhatsApp: ${shortHours()}.`}
      />

      <Band tone="white" labelledBy="aplicaciones-titulo">
        <SectionHead kicker={en ? "Use" : "Aplicación"} id="aplicaciones-titulo" title={en ? "Where they are used" : "Dónde se usan"} intro={en ? "Private companies and free zones." : "Empresas privadas y zonas francas."} />
        <CheckList items={s.aplicaciones} />
      </Band>

      <FaqBlock items={faqs} kicker={en ? "Questions" : "Preguntas"} title={en ? `About ${s.name.toLowerCase()}` : `Sobre ${s.name.toLowerCase()}`} tone="light" />

      <RelatedGrid
        kicker={en ? "Other lines" : "Otras líneas"}
        title={en ? "Other lines" : "Otras líneas"}
        id="otras-lineas"
        items={otras.map((o) => {
          const image = fotoLibre(o, usadas);
          if (image) usadas.add(image);
          return { href: en ? toEnglish(`/${o.slug}`) : `/${o.slug}`, title: o.name, desc: o.short, image, label: en ? "View line" : "Ver línea" };
        })}
      />

      <QuoteCTA
        eyebrow={`${en ? "Industrial supply" : "Suministro industrial"} · ${s.name}`}
        title={s.ctaTitle}
        text={en ? "Part number, photo or sample." : "Código, foto o muestra."}
        quoteItem={s.name}
        quoteTipo={s.name}
        whatsappHref={lineQuote}
        locale={locale}
      />
    </div>
  );
}
