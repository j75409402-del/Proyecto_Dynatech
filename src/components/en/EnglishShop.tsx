import { ServiceAvailabilityNotice } from "@/components/page/ServiceAvailabilityNotice";
import { Box, Cog, Factory, FileText, Ruler, Wrench } from "lucide-react";
import { QuoteCTA } from "@/components/cta/QuoteCTA";
import { PageHero } from "@/components/page/PageHero";
import { shortHours } from "@/components/page/TrustStrip";
import { Band, SectionHead, OfferGrid, QuoteChecklist, RelatedGrid } from "@/components/page/Blocks";
import { Reveal } from "@/components/motion/Reveal";
import { TallerGallery } from "@/components/industrial/TallerGallery";
import { CONTACT, SITE } from "@/lib/constants";
import { FaqBlock, type Faq } from "@/components/page/FaqBlock";
import { ENTREGA_EN, ENTREGA_LINEA_EN, ENVIO_FAQ_EN, ENVIO_PAIS_EN, HOURS_EN } from "@/lib/i18n/copy";
import { AREA_SERVED_RD_EN } from "@/lib/seo";
import { whatsappService } from "@/lib/whatsapp";

const HYDRAULIC_FAQS: Faq[] = [
  { q: "Is it better to repair a hydraulic cylinder or buy a new one?", a: "If the barrel and the rod are sound or can be recovered, repair is usually the better option. If the barrel is scored or deformed, or the rod cannot be saved, replacement is the better option. Dynatech diagnoses it and quotes both. Ready hydraulic cylinders are also available." },
  { q: "Who repairs hydraulic cylinders in the Dominican Republic?", a: `Dynatech Ingeniería SRL, at ${CONTACT.streetAddress}, Santo Domingo, repairs, rebuilds and fabricates custom hydraulic cylinders. We also supply ready cylinders. ${ENVIO_PAIS_EN}.` },
  { q: "What do I need to quote a hydraulic cylinder repair?", a: `A photo of the cylinder and of the failure, a photo of the nameplate, measurements (barrel, rod, stroke and mounting) and a drawing if you have one. WhatsApp (messages only) ${CONTACT.whatsappDisplay}.` },
  { q: "Do you replace seals on hydraulic cylinders?", a: "Yes. We change the seal kit to the cylinder's measurements." },
  { q: "Can you fabricate a hydraulic cylinder if the original no longer exists?", a: "Yes. We fabricate it to measure from a drawing, a sample or the measurements. The rod is recovered or made new, depending on the damage." },
  { q: "How long does delivery take?", a: ENTREGA_LINEA_EN },
  ENVIO_FAQ_EN,
];

export function EnglishShop({ kind }: { kind: "hydraulic" | "shop" }) {
  const hydraulic = kind === "hydraulic";
  const name = hydraulic ? "Hydraulic cylinders" : "Industrial machine shop";
  const path = hydraulic ? "/en/hydraulic-cylinders" : "/en/industrial-machine-shop";
  const mainQuote = whatsappService(hydraulic ? "hidraulico" : "mecanizado", undefined, "en");
  const heroFoto = hydraulic ? "/taller/torno-pieza-larga-polipasto.jpg" : "/taller/torno-eje-fresadora.jpg";
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Service",
    name: hydraulic ? "Hydraulic cylinder fabrication and repair in the Dominican Republic" : "Industrial machine shop in the Dominican Republic",
    serviceType: name,
    description: hydraulic
      ? "Repair and fabrication of hydraulic cylinders in Santo Domingo, Dominican Republic. Drawing, photo or sample. Quote on WhatsApp or by email."
      : "Lathe and milling machine in Santo Domingo. We machine parts from a drawing or a sample. Quote with the drawing or photos on WhatsApp or by email.",
    url: `${SITE.url}${path}`,
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: AREA_SERVED_RD_EN,
  };
  const related = [
    hydraulic
      ? { href: "/en/industrial-machine-shop", title: "Industrial machine shop", desc: "Parts from a drawing or a sample.", icon: Cog, label: "View the machine shop" }
      : { href: "/en/hydraulic-cylinders", title: "Hydraulic cylinders", desc: "Fabrication and repair of hydraulic cylinders.", image: "/products/cilindro-hidraulico.webp", imageAlt: "Double-acting hydraulic cylinder", label: "View hydraulic cylinders" },
    { href: "/en/services", title: "Pneumatic cylinder repair", desc: "Seal replacement, rods and components.", image: "/cilindros/taller-reparando.jpg", imageAlt: "Pneumatic cylinder on the shop bench, with seals and a rod beside it", label: "View cylinder repair" },
    { href: "/en/seals-and-components", title: "Seals and components", desc: "Seal kits, rods and custom components.", image: "/products/kit-sello-cilindro-neumatico.jpg", label: "View seals and components" },
  ];
  const machineFaqs: Faq[] = [
    { q: "Do you have a lathe and a milling machine in Santo Domingo?", a: "Yes. The Dynatech Ingeniería SRL shop in Santo Domingo machines parts on a lathe and a milling machine from a drawing or a sample. Quote by sending the drawing or photos of the part on WhatsApp or by email." },
    { q: "How do I quote machine-shop work?", a: "On WhatsApp or by email. Attach a photo, a part number or a drawing." },
    { q: "What details?", a: "A drawing, or photos of the part with a size reference; measurements and units; material if you know it; quantity; city and the date you need them." },
    { q: "Free zones?", a: "Yes. Private companies and free zones." },
    ENVIO_FAQ_EN,
    { q: "Where are you, and what are your hours?", a: `At ${CONTACT.address}. Hours: ${HOURS_EN.replace(/ · /g, " ")}.` },
    { q: "How long does delivery take?", a: ENTREGA_EN },
  ];
  return (
    <>
      <ServiceAvailabilityNotice service={hydraulic ? "hydraulic-cylinders" : "machining"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        locale="en"
        crumbs={[{ label: "Services", href: "/en/services" }, { label: name }]}
        kicker={hydraulic ? "Shop · Hydraulics" : "Shop · Machine shop"}
        title={name}
        lead={<p>{hydraulic ? "Dynatech Ingeniería SRL fabricates and repairs hydraulic cylinders in Santo Domingo, Dominican Republic. Drawing, photo or sample. Quote on WhatsApp or by email." : "Lathe and milling machine in Santo Domingo. Dynatech Ingeniería SRL machines parts from a drawing or a sample. Quote on WhatsApp or by email."}</p>}
        quoteHref={mainQuote}
        secondary={{ href: "#datos", label: "What to send" }}
        note={hydraulic ? "Photos of the cylinder or the drawing." : "A drawing, or photos with a size reference."}
        image={{ src: heroFoto, alt: hydraulic ? "A long hydraulic cylinder mounted on the lathe at the Dynatech shop, with a hoist" : "A hydraulic cylinder mounted on the lathe at the Dynatech shop; the milling machine is in the background", position: hydraulic ? "center 55%" : "center 45%" }}
        caption={{ label: "Real photo · Dynatech shop", text: hydraulic ? "Hydraulic cylinder in process" : "Lathe and milling machine, in the same shop" }}
        trust="lineas"
      />
      {hydraulic && (
        <Band tone="white" labelledBy="reparar-o-cambiar">
          <SectionHead kicker="Shop" id="reparar-o-cambiar" title="Repair or replace a hydraulic cylinder?" />
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-steel-300">
            <p><b className="text-surface">Short answer.</b> Repair makes sense when the barrel and the rod are in good condition or can be recovered. Replacement makes sense when the barrel is scored or deformed, or the rod is bent and cannot be saved. At Dynatech Ingeniería SRL, in Santo Domingo, we repair, rebuild and fabricate to measure. Ready hydraulic cylinders are also available. The rod is recovered or made new, depending on the damage.</p>
            <p><b className="text-surface">In the shop.</b> Diagnosis of the disassembled cylinder, seal replacement, a recovered or new rod, and lathe and milling work when it is needed.</p>
            <p><b className="text-surface">To quote.</b> A photo of the cylinder and of the failure, a photo of the nameplate if it has one, barrel, rod, stroke and mounting measurements, and a drawing or sample if you have them. WhatsApp (messages only) {CONTACT.whatsappDisplay}.</p>
            <p>{ENTREGA_LINEA_EN} {ENVIO_PAIS_EN}.</p>
          </div>
        </Band>
      )}
      {!hydraulic && (
        <Band tone="white" labelledBy="procesos">
          <SectionHead kicker="What we do" id="procesos" title="Lathe and milling machine" intro="New parts and spare parts." />
          <OfferGrid columns={3} compact quoteLabel="Request a quote" items={[
            { title: "Lathe", desc: "Round or turned parts: shafts, bushings, pins, spacers and threaded parts.", icon: Cog },
            { title: "Milling machine", desc: "Flat or block parts: plates, brackets, bases and flanges, with slots, keyways, steps or holes.", icon: Box },
            { title: "From a drawing or a sample", desc: "With your drawing we quote from its measurements and specifications. With a sample, we take the measurements from the original part.", icon: Ruler },
          ]} />
          <div className="taller-work">
            <div className="taller-work-head">
              <div><p className="section-kicker">Real work</p><h3>In our shop</h3></div>
              <p>Real work from our shop in Santo Domingo.</p>
            </div>
            <TallerGallery omitir={[heroFoto]} locale="en" />
          </div>
        </Band>
      )}
      <Band tone="light" labelledBy="que-cotizamos">
        <SectionHead kicker={hydraulic ? "What we do" : "How to start"} id="que-cotizamos" title={hydraulic ? "Repair or fabricate" : "Drawing or sample"} />
        <OfferGrid columns={2} compact quoteLabel="Request a quote" items={hydraulic ? [
          { title: "Repair a hydraulic cylinder", desc: "Tell us what's wrong and send photos of the complete cylinder, its ports and mounting points.", icon: Wrench, quote: whatsappService("hidraulico-reparar", undefined, "en") },
          { title: "Fabricate a hydraulic cylinder", desc: "Send the drawing, the sample or the measurements with their units, and what machine it is for.", icon: Factory, quote: whatsappService("hidraulico-fabricar", undefined, "en") },
        ] : [
          { title: "I have the drawing", desc: "Send the drawing as a PDF or a readable photo, with measurements and units; material and tolerances, if they are defined, and the quantity.", icon: FileText, quote: whatsappService("mecanizado", undefined, "en") },
          { title: "I have the part or a sample", desc: "Send photos of the part next to a ruler or a tape measure and tell us what it does. If we need the physical sample, we will say so.", icon: Box, quote: whatsappService("mecanizado", undefined, "en") },
        ]} />
        {hydraulic && (
          <div className="taller-work">
            <div className="taller-work-head">
              <div><p className="section-kicker">Real work</p><h3>Hydraulic cylinders in our shop</h3></div>
              <p>Real work from our shop in Santo Domingo.</p>
            </div>
            <TallerGallery omitir={[heroFoto]} locale="en" />
          </div>
        )}
      </Band>
      <div id="datos" className="scroll-mt-28">
        <QuoteChecklist
          kicker="02 · To quote"
          title="What to send"
          intro="Whatever you have is enough."
          items={(hydraulic
            ? ["Photos of the complete cylinder, its ports and mounting points", "What's wrong, or what work you need", "Drawing, sample or available measurements, with their units", "The machine or application where it works", "Quantity, city and the date you need it"]
            : ["A drawing, or photos of the part with a size reference", "Measurements and units; tolerances only if they are defined on your drawing", "Material, if you know it or it is specified", "How many parts, and what machine they are for", "City and the date you need them"]
          ).map((title) => ({ title }))}
          quoteHref={mainQuote}
          quoteLabel="Quote on WhatsApp"
          note={`WhatsApp hours: ${shortHours(HOURS_EN)}.`}
        />
      </div>
      <Band tone="white" labelledBy="evaluacion">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="section-kicker">03 · The quote</p>
            <h2 id="evaluacion" className="section-title">In the quote</h2>
          </div>
          <div className="lg:col-span-7 lg:pt-8">
            <p className="text-lg leading-relaxed text-steel-300">{hydraulic ? "The photos guide the quote. The exact scope of a repair is confirmed when we inspect the cylinder in the shop." : "If you do not have a drawing, we start with photos and a description of what the part does. If we need the physical sample or another measurement, we say so before quoting."}</p>
            <p className="mt-4 leading-relaxed text-steel-300">Scope, lead time and terms, in writing.</p>
          </div>
        </Reveal>
      </Band>
      <FaqBlock items={hydraulic ? HYDRAULIC_FAQS : machineFaqs} kicker="04 · Questions" title={`About ${name.toLowerCase()}`} tone="light" />
      <RelatedGrid kicker="Related" title="Other shop services" id="servicio-relacionado" items={related} />
      <QuoteCTA locale="en" eyebrow="Shop" title={hydraulic ? "Quote the cylinder" : "Quote the part"} text={hydraulic ? "Photos of the cylinder or the drawing." : "A drawing, or photos with a size reference."} whatsappHref={mainQuote} />
    </>
  );
}
