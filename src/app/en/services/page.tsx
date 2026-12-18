import { ServiceAvailabilityNotice } from "@/components/page/ServiceAvailabilityNotice";
import type { Metadata } from "next";
import { AREA_SERVED_RD_EN, englishMetadata } from "@/lib/seo";
import { ENVIO_FAQ_EN } from "@/lib/i18n/copy";
import { Reveal } from "@/components/motion/Reveal";
import { AccordionItem } from "@/components/ui/Accordion";
import { QuoteCTA } from "@/components/cta/QuoteCTA";
import { PageHero } from "@/components/page/PageHero";
import { shortHours } from "@/components/page/TrustStrip";
import { HOURS_EN } from "@/lib/i18n/copy";
import { Band, SectionHead, OfferGrid, QuoteChecklist, RelatedGrid, Steps } from "@/components/page/Blocks";
import { SITE } from "@/lib/constants";
import Link from "next/link";
import { ArrowUpRight, Cog, Factory, FileText, RotateCcw, Settings2, ShieldCheck, Wrench } from "lucide-react";
import { whatsappService } from "@/lib/whatsapp";

const DESCRIPTION = "Pneumatic cylinder repair and rebuild in Santo Domingo: seal replacement, rods and components. Quote with a photo or a part number on WhatsApp or by email.";

export const metadata: Metadata = {
  ...englishMetadata("Pneumatic cylinder repair in Santo Domingo", DESCRIPTION, "/servicios"),
  keywords: ["pneumatic cylinder repair", "pneumatic cylinder rebuild", "seal replacement", "pneumatic cylinders in the Dominican Republic"],
};

const FAQS = [
  { q: "Where do you repair pneumatic cylinders in Santo Domingo?", a: "At the Dynatech Ingeniería SRL shop in Santo Domingo. We repair and rebuild: seal replacement, rods and components. Quote with a photo of the cylinder or the part number on WhatsApp or by email." },
  { q: "How long does a pneumatic cylinder repair take?", a: "It depends on spare-part availability and how complex the damage is. After the technical inspection we give you an estimated time together with the quote." },
  { q: "Do you repair cylinders that are no longer made, or very old ones?", a: "Yes. When the original spare is not available, we fabricate the component (rod, barrel, cap or piston) to measure from the original cylinder or from a drawing." },
  { q: "Can I send only the drawing, without the physical cylinder?", a: "Yes. We fabricate from a drawing. Send the technical specifications and we will quote the complete fabrication." },
  { q: "What does a seal change include?", a: "Full disassembly of the cylinder, seal replacement with a quality spare, and cleaning." },
  ENVIO_FAQ_EN,
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Pneumatic cylinder repair in Santo Domingo",
  serviceType: "Repair and rebuild of pneumatic cylinders",
  provider: { "@id": `${SITE.url}/#business` },
  areaServed: AREA_SERVED_RD_EN,
  description: DESCRIPTION,
  url: `${SITE.url}/en/services`,
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const REPAIR = [
  { id: "reparacion", icon: Wrench, title: "Pneumatic cylinder repair", desc: "Diagnosis and full repair, with a quality spare.", image: "/cilindros/taller-reparando.jpg", imageAlt: "Reference image: a technician repairing a pneumatic cylinder", imageFit: "cover" as const },
  { id: "reconstruccion", icon: RotateCcw, title: "Cylinder rebuild", desc: "Full disassembly, replacement of the damaged components and assembly to the right tolerances.", image: "/banners/cilindros-taller-wide.webp", imageAlt: "Reference image: a pneumatic cylinder with its components on the bench", imageFit: "cover" as const },
  { id: "cambio-de-sellos", icon: ShieldCheck, title: "Seal replacement", desc: "Seal replacement with a quality spare to stop air leaks.", image: "/products/kits-sello-smc.jpg", imageAlt: "Catalog image: replacement seal kits for pneumatic cylinders", imageNote: "Catalog image" },
];

const FAB = [
  { id: "fabricacion", icon: Factory, title: "Pneumatic cylinder fabrication" },
  { id: "bajo-muestra-o-plano", icon: FileText, title: "Fabrication from a sample or a drawing" },
  { id: "personalizados", icon: Settings2, title: "Custom pneumatic cylinders" },
];

const PROCESO = [
  { title: "Photos and details", text: "You share photos of the cylinder, its nameplate and the failure on WhatsApp." },
  { title: "Diagnosis", text: "We take it apart and check the barrel, piston, rod, caps and seals." },
  { title: "Replacement", text: "We change what is damaged. If there is no original spare, we fabricate the component to measure." },
  { title: "Assembly", text: "We assemble the cylinder to the right tolerances." },
];

export default function EnglishServicesPage() {
  const quote = whatsappService("neumatico-reparar", undefined, "en");
  return (
    <div>
      <ServiceAvailabilityNotice service={"pneumatic-cylinders"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero
        locale="en"
        crumbs={[{ label: "Services" }]}
        kicker="Shop · Cylinder repair"
        title="Pneumatic cylinder repair in Santo Domingo"
        lead={<p>Leaks, wear or impact damage. Quote with a photo of the cylinder or the part number on WhatsApp or <a href="/correo?lang=en" className="font-semibold text-signal underline decoration-signal underline-offset-4">email</a>.</p>}
        quoteHref={quote}
        secondary={{ href: "#proceso", label: "The process" }}
        note={<><>Photo and nameplate. </><Link href="/en/hydraulic-cylinders" className="underline underline-offset-4">Hydraulic</Link></>}
        image={{ src: "/cilindros/taller-portada-v2.webp", alt: "Reference image: a technician checking a pneumatic cylinder on the bench" }}
        caption={{ text: "Repair · Rebuild · Seals" }}
        trust="cilindros"
      />
      <Band tone="white" id="proceso" labelledBy="proceso-titulo">
        <SectionHead kicker="Process" id="proceso-titulo" title="How we repair it" intro="The scope is confirmed when we inspect the cylinder." />
        <Steps items={PROCESO} />
      </Band>
      <Band tone="light" labelledBy="servicios-titulo">
        <SectionHead kicker="Offer" id="servicios-titulo" title="Repair and seals" />
        <OfferGrid quoteLabel="Request a quote" needLabel="We need" items={REPAIR.map((s) => ({ ...s, quote: whatsappService("neumatico-reparar", s.title, "en") }))} />
        <Reveal className="fab-aside">
          <div>
            <p className="section-kicker">Need a new one?</p>
            <p className="fab-aside-text">Custom cylinder fabrication, from a drawing or a sample, has its own page.</p>
          </div>
          <ul>
            {FAB.map((s) => (
              <li key={s.id} id={s.id} className="scroll-mt-28">
                <Link href="/en/pneumatic-cylinders" className="group">
                  <s.icon className="h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                  <span>{s.title}</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Band>
      <QuoteChecklist
        kicker="03 · To quote"
        title="What to send to quote a repair"
        intro="Photos of the cylinder and its nameplate are enough to start. Add whatever you have:"
        items={[
          { title: "Photos of the complete cylinder and its nameplate" },
          { title: "What's wrong", text: "Air leak, scored or bent rod, impact, it won't extend or retract." },
          { title: "Bore x stroke", text: "In mm or inches, if you know them." },
          { title: "Make, model or part number", text: "If the nameplate is readable." },
          { title: "Quantity and delivery city" },
        ]}
        quoteHref={quote}
        quoteLabel="Quote on WhatsApp"
        note={`WhatsApp hours: ${shortHours(HOURS_EN)}.`}
      />
      <Band tone="white" id="preguntas-frecuentes" labelledBy="faq-titulo">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="section-kicker">05 · Questions</p>
            <h2 id="faq-titulo" className="section-title">Questions</h2>
          </div>
          <div className="lg:col-span-8">
            {FAQS.map((faq, i) => (
              <AccordionItem key={faq.q} question={faq.q} defaultOpen={i === 0}>{faq.a}</AccordionItem>
            ))}
          </div>
        </div>
      </Band>
      <RelatedGrid
        kicker="Related"
        title="More about cylinders"
        id="cilindros-relacionado"
        items={[
          { href: "/en/pneumatic-cylinders", title: "Custom pneumatic cylinders", desc: "Cylinder types and fabrication from a drawing, a sample or measurements.", image: "/products/cilindros-neumaticos.jpg", label: "View cylinder types" },
          { href: "/en/seals-and-components", title: "Seals and components", desc: "Seal kits, rods and parts for your cylinder.", image: "/products/kit-sello-cilindro-neumatico.jpg", label: "View seals and components" },
          { href: "/en/hydraulic-cylinders", title: "Hydraulic cylinders", desc: "Fabrication and repair of hydraulic cylinders.", image: "/products/cilindro-hidraulico.webp", imageAlt: "Double-acting hydraulic cylinder", label: "View hydraulic cylinders" },
          { href: "/en/industrial-machine-shop", title: "Industrial machine shop", desc: "Parts from a drawing or a sample.", icon: Cog, label: "View the machine shop" },
        ]}
      />
      <QuoteCTA
        locale="en"
        eyebrow="Repair · Rebuild · Seal replacement"
        title="Does your cylinder leak or has it stopped working?"
        text="Send photos of the cylinder and its nameplate on WhatsApp. We confirm scope, lead time and terms in the quote."
        whatsappHref={quote}
      />
    </div>
  );
}
