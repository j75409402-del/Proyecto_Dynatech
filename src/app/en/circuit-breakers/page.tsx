import type { Metadata } from "next";
import { Boxes } from "lucide-react";
import { QuoteCTA, quoteHref } from "@/components/cta/QuoteCTA";
import { PageHero } from "@/components/page/PageHero";
import { shortHours } from "@/components/page/TrustStrip";
import { Band, SectionHead, OfferGrid, QuoteChecklist, RelatedGrid } from "@/components/page/Blocks";
import { FaqBlock, type Faq } from "@/components/page/FaqBlock";
import { CONTACT, SITE } from "@/lib/constants";
import { ENTREGA_LINEA_EN, ENVIO_FAQ_EN, HOURS_EN, WHATSAPP_ONLY_EN } from "@/lib/i18n/copy";
import { AREA_SERVED_RD_EN, englishMetadata } from "@/lib/seo";

const TITLE = "Industrial and DIN-rail breakers in Santo Domingo";
const DESCRIPTION = "Industrial breakers and DIN-rail breakers in Santo Domingo: DIN rail, molded case and panel. Quote with a part number or a photo of the label on WhatsApp or by email.";
const QUOTE = quoteHref("Breakers", "Electrical control", "en");

const TIPOS = [
  { id: "din-1", title: "DIN rail, 1 pole", desc: "One module, with terminals top and bottom. We also quote any other number of poles and any amperage.", image: "/grid/breaker-din-1-polo.jpg", imageAlt: "One-pole DIN-rail breaker, no brand names" },
  { id: "din-2", title: "DIN rail, 2 poles", desc: "Two modules together, for two poles.", image: "/grid/breaker-din-2-polos.jpg", imageAlt: "Two-pole DIN-rail breaker, no brand names" },
  { id: "din-3", title: "DIN rail, 3 poles", desc: "Three modules together, for three poles.", image: "/grid/breaker-din-3-polos.jpg", imageAlt: "Three-pole DIN-rail breaker, no brand names" },
  { id: "mccb", title: "Molded case (MCCB)", desc: "A larger case, with a handle and power terminals, for distribution panels.", image: "/grid/breaker-mccb.jpg", imageAlt: "Molded-case breaker with three terminals, no brand names" },
  { id: "panel", title: "Panel type", desc: "Plug-in breaker, with the metal stabs for the panel.", image: "/grid/breaker-panel.jpg", imageAlt: "Panel breaker with connection stabs, no brand names" },
];

const FAQS: Faq[] = [
  { q: "Where do I buy industrial breakers in Santo Domingo?", a: `From Dynatech Ingeniería SRL, ${CONTACT.streetAddress}, Santo Domingo. Industrial and DIN-rail breakers, by quote from a part number or a photo of the label on WhatsApp or by email.` },
  { q: "Do you sell DIN-rail breakers?", a: "Yes. DIN-rail breakers in 1, 2 and 3 poles, and any other number of poles and any amperage, by quote. Molded-case and panel types as well." },
  { q: "Do you sell molded-case breakers for industrial panels?", a: "Yes. DIN rail, molded case (MCCB) and panel, in any number of poles and any amperage, by quote. Tell us the amperage, poles, voltage and kA." },
  { q: "Can I quote a breaker from a photo only?", a: "Yes. With a photo of the label we quote the same model or an equivalent." },
  { q: "How long does delivery take?", a: ENTREGA_LINEA_EN },
  ENVIO_FAQ_EN,
  { q: "Do you install breakers or build panels?", a: "No. On this line we only supply." },
];

export const metadata: Metadata = englishMetadata(TITLE, DESCRIPTION, "/breakers");

export default function Page() {
  const schema = { "@context": "https://schema.org", "@type": "Service", name: TITLE, description: DESCRIPTION, url: `${SITE.url}/en/circuit-breakers`, provider: { "@id": `${SITE.url}/#business` }, areaServed: AREA_SERVED_RD_EN };
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero
        locale="en"
        crumbs={[{ label: "Electrical control", href: "/en/electrical-control" }, { label: "Circuit breakers" }]}
        kicker="Industrial supply · Electrical control"
        title={TITLE}
        lead={<p>Industrial breakers and DIN-rail breakers, molded-case (MCCB) and panel. Quote with the part number or a photo of the label on WhatsApp or <a href="/correo?lang=en" className="font-semibold text-signal underline decoration-signal underline-offset-4">email</a>.</p>}
        quoteHref={QUOTE}
        secondary={{ href: "#tipos", label: "View types" }}
        note={`${WHATSAPP_ONLY_EN} ${CONTACT.whatsappDisplay}. On this line we only supply.`}
        image={{ src: "/grid/breaker-din-3-polos.jpg", alt: "Three-pole DIN-rail breaker, no brand names", fit: "contain" }}
        trust="lineas"
      />
      <Band tone="white" id="tipos" labelledBy="breakers-tipos">
        <SectionHead kicker="Supply" id="breakers-tipos" title="What we supply" intro="DIN rail in 1, 2 and 3 poles, molded case and panel. Also any other number of poles and any amperage." />
        <OfferGrid columns={3} quoteLabel="Request a quote" items={TIPOS.filter((t) => t.id !== "mccb").map((t) => ({ ...t, quote: QUOTE }))} />
        <h2 id="mccb" className="section-title mt-12">Molded-case breakers (MCCB)</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-steel-300">For distribution and main panels, by quote.</p>
        <OfferGrid columns={3} quoteLabel="Request a quote" items={TIPOS.filter((t) => t.id === "mccb").map((t) => ({ ...t, quote: QUOTE }))} />
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-steel-300">{ENTREGA_LINEA_EN} We deliver throughout the country.</p>
      </Band>
      <Band tone="light" labelledBy="breakers-codigo">
        <SectionHead kicker="By part number" id="breakers-codigo" title="Original parts by part number" />
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-steel-300">We supply original products by part number. Send the code or a photo of the label.</p>
      </Band>
      <QuoteChecklist
        kicker="To quote"
        title="What to send"
        intro="A photo of the label is enough. If you know them, these details sharpen the quote."
        items={[
          { title: "Photo or part number", text: "A photo of the label, the part number or a drawing." },
          { title: "Amperage", text: "The breaker's rated current." },
          { title: "Number of poles" },
          { title: "Voltage" },
          { title: "Interrupting capacity (kA)" },
          { title: "Mounting", text: "DIN rail, molded case or panel." },
          { title: "Quantity and delivery city" },
        ]}
        quoteHref={QUOTE}
        quoteLabel="Quote on WhatsApp"
        note={`${WHATSAPP_ONLY_EN} ${CONTACT.whatsappDisplay}. Hours: ${shortHours(HOURS_EN)}.`}
      />
      <FaqBlock items={FAQS} kicker="Questions" title="About breakers" tone="light" />
      <RelatedGrid kicker="The line" title="Electrical control" id="breakers-relacionado" items={[{ href: "/en/electrical-control", title: "Electrical control", desc: "Contactors, relays, fuses, push buttons and more. Breakers too.", icon: Boxes, label: "View electrical control" }]} />
      <QuoteCTA locale="en" eyebrow="Breakers · Santo Domingo" title="Quote the breaker with a photo" text={`Amperage, poles, voltage and kA, or a photo of the label. ${WHATSAPP_ONLY_EN} ${CONTACT.whatsappDisplay}. We deliver throughout the country.`} whatsappHref={QUOTE} />
    </div>
  );
}
