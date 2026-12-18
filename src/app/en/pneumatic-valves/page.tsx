import type { Metadata } from "next";
import { QuoteCTA } from "@/components/cta/QuoteCTA";
import { PageHero } from "@/components/page/PageHero";
import { shortHours } from "@/components/page/TrustStrip";
import { Band, SectionHead, OfferGrid, QuoteChecklist, RelatedGrid } from "@/components/page/Blocks";
import { SITE } from "@/lib/constants";
import { AREA_SERVED_RD_EN, englishMetadata } from "@/lib/seo";
import { FaqBlock } from "@/components/page/FaqBlock";
import { ENTREGA_LINEA_EN, ENVIO_FAQ_EN, HOURS_EN } from "@/lib/i18n/copy";
import { getSolucion } from "@/lib/soluciones";
import { whatsappService } from "@/lib/whatsapp";

const neumatica = getSolucion("neumatica");
const sub = neumatica.subcategorias.find((item) => item.id === "valvulas")!;
const title = "Solenoid valves in Santo Domingo · Dynatech";
const description = "Solenoid valves and pneumatic valves in Santo Domingo: 2/2, 3/2, 5/2 and 5/3. 24 VDC and 110 VAC coils. Quote with a part number or a label photo on WhatsApp or by email.";

export const metadata: Metadata = englishMetadata(title, description, "/valvulas-neumaticas", sub.image);

const information = [
  { title: "Reference and photos", text: "The full part number and a readable photo of the label. Add a picture of the valve and its ports; if it has a function symbol, include it." },
  { title: "Configuration and actuation", text: "The known configuration (3/2, 5/2 or 5/3) and how it is actuated on your machine. If you do not have that, the part number or the photos are enough to review the request." },
  { title: "Ports and mounting", text: "Port size and thread type, if they are documented. Say whether it is mounted alone or on a manifold, and send photos of the mounting." },
  { title: "Electrical and operating data", text: "If it has a coil, its label. We work with 24 VDC and 110 VAC coils. Add what the valve does on the machine." },
  { title: "Quantity and delivery city" },
];

const TIPOS = [
  { id: "direccionales", title: "Directional valves", desc: "They control the path and direction of air to cylinders and actuators.", ejemplos: ["2/2", "3/2", "5/2", "5/3"], image: "/products/valvulas-smc.jpg", imageAlt: "Directional pneumatic valves in different configurations" },
  { id: "solenoides", title: "Solenoid valves and coils", desc: "Electrically actuated valves. 24 VDC and 110 VAC coils. Share the coil label.", image: "/products/bobinas-smc.jpg", imageAlt: "Coils for pneumatic solenoid valves" },
  { id: "conjuntos", title: "Valve manifolds", desc: "Valves mounted on a common base. Say how many positions it has and send photos of the mounting.", image: "/products/manifold-smc.jpg", imageAlt: "Pneumatic valve manifold on a common base" },
  { id: "descarga-y-cheque", title: "Quick exhaust and check", desc: "Say what it does in the circuit and share photos of the ports.", ejemplos: ["Quick exhaust", "Check"], image: "/products/valvulas-mac.jpg", imageAlt: "Pneumatic valves of different types and ports" },
];

export default function Page() {
  const quote = whatsappService("componente", "Pneumatic valves", "en");
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    description,
    url: `${SITE.url}/en/pneumatic-valves`,
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: AREA_SERVED_RD_EN,
  };
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero
        locale="en"
        crumbs={[{ label: "Pneumatics", href: "/en/pneumatics" }, { label: "Pneumatic valves" }]}
        kicker="Industrial pneumatics · Valves"
        title="Solenoid valves and pneumatic valves in Santo Domingo"
        lead={<p>2/2, 3/2, 5/2 and 5/3 valves and 24 VDC and 110 VAC solenoid valves. Quote by sending the part number or a photo of the label on WhatsApp or <a href="/correo?lang=en" className="font-semibold text-signal underline decoration-signal underline-offset-4">email</a>.</p>}
        quoteHref={quote}
        secondary={{ href: "#tipos", label: "View the line catalog" }}
        note="Send the part number or a photo of the label. If you do not have it, a photo of the valve and its ports is enough to start."
        image={{ src: sub.image!, alt: "Pneumatic solenoid valve, no brand names", fit: "contain" }}
        trust="lineas"
      />
      <Band tone="light" id="tipos" labelledBy="tipos-titulo">
        <SectionHead kicker="01 · What we quote" id="tipos-titulo" title="Configurations and types" intro="For a replacement, share the reference of the existing component: appearance alone does not confirm that two valves are compatible." />
        <OfferGrid columns={4} quoteLabel="Request a quote" items={TIPOS.map((t) => ({ ...t, quote: whatsappService("componente", t.title, "en") }))} />
      </Band>
      <QuoteChecklist kicker="02 · To quote" title="What to send to quote a valve" intro="Send the details you have. You do not need to fill in the ones you do not know." items={information} quoteHref={quote} quoteLabel="Quote on WhatsApp" note={`WhatsApp hours: ${shortHours(HOURS_EN)}.`} />
      <FaqBlock items={[
        { q: "Where do I buy solenoid valves in Santo Domingo?", a: "From Dynatech Ingeniería SRL. Solenoid valves and 2/2, 3/2, 5/2 and 5/3 pneumatic valves, with 24 VDC and 110 VAC coils. Quote with the part number or a photo of the label on WhatsApp or by email." },
        { q: "Is Dynatech a solenoid valve supplier in the DR?", a: "Yes. We supply solenoid valves and 3/2, 5/2 and 5/3 pneumatic valves, with 24 VDC and 110 VAC coils, by quote from Santo Domingo." },
        { q: "Can you quote original valves by part number?", a: "Yes. We quote the original part by part number. If it is not available, we offer another first-quality option." },
        { q: "How long does delivery take?", a: ENTREGA_LINEA_EN },
        ENVIO_FAQ_EN,
        { q: "Do you install or program?", a: "No. In pneumatics we only supply." },
      ]} kicker="Questions" title="About pneumatic valves" tone="light" />
      <RelatedGrid kicker="Your pneumatic system" title="Related components" id="valvulas-relacionado" items={[
        { href: "/en/pneumatic-cylinders", title: "Pneumatic cylinders", desc: "Cylinder types and custom fabrication.", image: "/products/cilindros-neumaticos.jpg", label: "View cylinder types" },
        { href: "/en/pneumatics#conexiones", title: "Fittings and connectors", desc: "Connectors, elbows, tees and flow controls.", image: "/products/fittings-neumaticos.jpg", label: "View fittings" },
        { href: "/en/pneumatics#frl", title: "FRL units and regulators", desc: "Compressed-air preparation.", image: "/products/unidades-frl-smc.jpg", label: "View FRL units" },
        { href: "/en/pneumatics#accesorios", title: "Pneumatic accessories", desc: "Actuators, shock absorbers, vacuum generators and more.", image: "/products/accesorios-neumaticos-todos.jpg", label: "View accessories" },
      ]} />
      <QuoteCTA locale="en" eyebrow="Pneumatic valves · Dominican Republic" title="Send the reference of the valve you need" text="Share the part number, photos and whatever you know about the application. We reply with availability and terms in the quote." whatsappHref={quote} />
    </div>
  );
}
