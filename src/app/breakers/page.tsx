import type { Metadata } from "next";
import { Boxes } from "lucide-react";
import { QuoteCTA, quoteHref } from "@/components/cta/QuoteCTA";
import { PageHero } from "@/components/page/PageHero";
import { shortHours } from "@/components/page/TrustStrip";
import { Band, SectionHead, OfferGrid, QuoteChecklist, RelatedGrid } from "@/components/page/Blocks";
import { FaqBlock, type Faq } from "@/components/page/FaqBlock";
import { CONTACT, SITE } from "@/lib/constants";
import { ENTREGA_LINEA, ENVIO_FAQ } from "@/lib/entrega";
import { alternatesFor } from "@/lib/i18n/paths";
import { AREA_SERVED_RD } from "@/lib/seo";

const TITLE = "Breakers industriales y tipo DIN en Santo Domingo";
const DESCRIPTION =
  "Breakers industriales y breaker tipo DIN en Santo Domingo: riel DIN, caja moldeada y panel. Cotiza con código o foto de la etiqueta por WhatsApp o correo.";

const QUOTE = quoteHref("Breakers", "Control eléctrico");

const MARCAS = ["Schneider Electric", "ABB", "Siemens", "Eaton"] as const;

const TIPOS = [
  { id: "din-1", title: "Riel DIN, 1 polo", desc: "Un módulo, con bornes arriba y abajo. También cotizamos cualquier otro número de polos y amperaje.", image: "/grid/breaker-din-1-polo.jpg", imageAlt: "Breaker de un polo para riel DIN, sin marcas" },
  { id: "din-2", title: "Riel DIN, 2 polos", desc: "Dos módulos juntos, para dos polos.", image: "/grid/breaker-din-2-polos.jpg", imageAlt: "Breaker de dos polos para riel DIN, sin marcas" },
  { id: "din-3", title: "Riel DIN, 3 polos", desc: "Tres módulos juntos, para tres polos.", image: "/grid/breaker-din-3-polos.jpg", imageAlt: "Breaker de tres polos para riel DIN, sin marcas" },
  { id: "mccb", title: "Caja moldeada (MCCB)", desc: "Caja más grande, con mango y bornes de potencia, para tableros de distribución.", image: "/grid/breaker-mccb.jpg", imageAlt: "Breaker de caja moldeada con tres bornes, sin marcas" },
  { id: "panel", title: "Tipo panel", desc: "Breaker enchufable, con las uñas metálicas para el panel.", image: "/grid/breaker-panel.jpg", imageAlt: "Breaker tipo panel con uñas de conexión, sin marcas" },
];

const FAQS: Faq[] = [
  { q: "¿Dónde comprar breakers industriales en Santo Domingo?", a: `En Dynatech Ingeniería SRL, ${CONTACT.streetAddress}, Santo Domingo. Breakers industriales y breaker tipo DIN, bajo cotización por código o foto de la etiqueta por WhatsApp o correo.` },
  { q: "¿Venden breaker tipo DIN?", a: "Sí. Breaker tipo DIN de 1, 2 y 3 polos, y cualquier otro número de polos y amperaje, bajo cotización. También caja moldeada y tipo panel." },
  { q: "¿Venden breakers de caja moldeada para tableros industriales?", a: "Sí. Riel DIN, caja moldeada (MCCB) y panel, en cualquier número de polos y amperaje, bajo cotización. Indica amperaje, polos, tensión y kA." },
  { q: "¿Puedo cotizar un breaker solo con una foto?", a: "Sí. Con la foto de la etiqueta cotizamos el mismo modelo o un equivalente." },
  { q: "¿Cuánto tarda la entrega?", a: ENTREGA_LINEA },
  ENVIO_FAQ,
  { q: "¿Instalan breakers o arman tableros?", a: "No. En esta línea solo suministramos." },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: alternatesFor("/breakers"),
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/breakers" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function BreakersPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: TITLE,
    description: DESCRIPTION,
    url: `${SITE.url}/breakers`,
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: AREA_SERVED_RD,
  };
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero
        crumbs={[{ label: "Control eléctrico", href: "/control-electrico" }, { label: "Breakers" }]}
        kicker="Suministro industrial · Control eléctrico"
        title={TITLE}
        lead={<p>Breakers industriales y breaker tipo DIN, de caja moldeada (MCCB) y de panel. Cotiza con el código o una foto de la etiqueta por WhatsApp o <a href="/correo" className="font-semibold text-signal underline decoration-signal underline-offset-4">correo</a>.</p>}
        quoteHref={QUOTE}
        secondary={{ href: "#tipos", label: "Ver tipos" }}
        note={`WhatsApp (solo mensajes) ${CONTACT.whatsappDisplay}. En esta línea solo suministramos.`}
        visual={
          <div className="flex h-full flex-col justify-center gap-5 bg-white p-8 text-surface">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-steel-300">Marcas comunes</p>
            <ul className="grid gap-3 text-lg font-semibold">
              {MARCAS.map((marca) => <li key={marca}>{marca}</li>)}
            </ul>
            <p className="text-base leading-relaxed text-steel-300">Suministramos productos originales por código.</p>
          </div>
        }
        trust="lineas"
      />

      <Band tone="white" id="tipos" labelledBy="breakers-tipos">
        <SectionHead kicker="Suministro" id="breakers-tipos" title="Breaker tipo DIN y breakers industriales" intro="Riel DIN de 1, 2 y 3 polos, caja moldeada y panel. También cualquier otro número de polos y amperaje." />
        <OfferGrid columns={3} items={TIPOS.filter((t) => t.id !== "mccb").map((t) => ({ ...t, quote: QUOTE }))} />
        <h2 id="mccb" className="section-title mt-12">Breakers de caja moldeada (MCCB)</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-steel-300">Para tableros de distribución y principales, bajo cotización.</p>
        <OfferGrid columns={3} items={TIPOS.filter((t) => t.id === "mccb").map((t) => ({ ...t, quote: QUOTE }))} />
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-steel-300">{ENTREGA_LINEA} Entregamos en todo el país.</p>
      </Band>

      <Band tone="light" labelledBy="breakers-marcas">
        <SectionHead kicker="Por código" id="breakers-marcas" title="Marcas comunes" />
        <ul className="mt-8 grid gap-3 text-base font-semibold text-surface sm:grid-cols-2">
          {MARCAS.map((marca) => <li key={marca}>{marca}</li>)}
        </ul>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-steel-300">Suministramos productos originales por código.</p>
      </Band>

      <QuoteChecklist
        kicker="Para cotizar"
        title="Qué enviar"
        intro="Con la foto de la etiqueta basta. Si los conoces, estos datos afinan la cotización."
        items={[
          { title: "Foto o código", text: "Foto de la etiqueta, el código o un plano." },
          { title: "Amperaje", text: "La corriente nominal del breaker." },
          { title: "Número de polos" },
          { title: "Tensión" },
          { title: "Capacidad interruptiva (kA)" },
          { title: "Tipo de montaje", text: "Riel DIN, caja moldeada o panel." },
          { title: "Cantidad y ciudad de entrega" },
        ]}
        quoteHref={QUOTE}
        note={`WhatsApp (solo mensajes) ${CONTACT.whatsappDisplay}. Atención: ${shortHours()}.`}
      />

      <FaqBlock items={FAQS} kicker="Preguntas" title="Sobre breakers" tone="light" />

      <RelatedGrid
        kicker="La línea"
        title="Control eléctrico"
        id="breakers-relacionado"
        items={[{ href: "/control-electrico", title: "Control eléctrico", desc: "Contactores, relés, fusibles, pulsadores y más. También breakers.", icon: Boxes, label: "Ver control eléctrico" }]}
      />

      <QuoteCTA
        eyebrow="Breakers · Santo Domingo"
        title="Cotiza el breaker con una foto"
        text={`Amperaje, polos, tensión y kA, o la foto de la etiqueta. WhatsApp (solo mensajes) ${CONTACT.whatsappDisplay}. Entregamos en todo el país.`}
        ctaLabel="Cotizar por WhatsApp"
        whatsappHref={QUOTE}
      />
    </div>
  );
}
