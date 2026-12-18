import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SolucionPage } from "@/components/soluciones/SolucionPage";
import { Band, SectionHead } from "@/components/page/Blocks";
import { Reveal } from "@/components/motion/Reveal";
import { getSolucion } from "@/lib/soluciones";
import { CONTACT, SITE } from "@/lib/constants";
import { ENTREGA_LINEA_EN, ENVIO_FAQ_EN, HOURS_EN } from "@/lib/i18n/copy";
import { englishMetadata, AREA_SERVED_RD_EN } from "@/lib/seo";
import type { Faq } from "@/components/page/FaqBlock";

const solucion = getSolucion("neumatica");

const TITLE = "Industrial pneumatics in Santo Domingo · Dynatech";
const DESCRIPTION =
  "Solenoid valves, pneumatic valves, FRL units, fittings and hose in Santo Domingo. Quote with a part number or a label photo on WhatsApp or by email.";

const FAQS: Faq[] = [
  { q: "Where do I buy pneumatics in Santo Domingo?", a: "From Dynatech Ingeniería SRL. Solenoid valves, pneumatic valves, FRL units, fittings and hose, from Santo Domingo for the whole Dominican Republic. Quote by sending the part number or a photo of the label on WhatsApp or by email." },
  { q: "Does Dynatech sell solenoid valves in the DR?", a: "Yes. Solenoid and directional valves, 2/2, 3/2, 5/2 and 5/3, by quote from Santo Domingo." },
  { q: "Can you get original spare parts by part number in the DR?", a: "Yes. We supply original parts by part number. We quote the exact code you send." },
  { q: "Do you have equivalents?", a: "We quote the original part by part number. If it is not available, we offer another first-quality option." },
  { q: "How long does delivery take?", a: ENTREGA_LINEA_EN },
  ENVIO_FAQ_EN,
  { q: "Can you replace a cylinder that is no longer made?", a: "Yes. We fabricate it to order from a drawing, a sample or measurements, in mm or inches." },
  { q: "Do you repair pneumatic cylinders?", a: "Yes. Repair, rebuild and seal replacement." },
  { q: "Do you install or program?", a: "No. In pneumatics we only supply." },
  { q: "Do you serve free zones?", a: "Yes. Private companies and free zones in the country." },
  { q: "How do I know availability?", a: "Availability and lead time are confirmed in the quote." },
];

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE.url}/#business`,
  name: "Dynatech Ingeniería SRL",
  url: `${SITE.url}/en/pneumatics`,
  telephone: "+1-809-854-2800",
  email: CONTACT.email,
  taxID: SITE.rnc,
  address: {
    "@type": "PostalAddress",
    streetAddress: CONTACT.streetAddress,
    addressLocality: CONTACT.locality,
    addressCountry: "DO",
  },
  areaServed: AREA_SERVED_RD_EN,
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "16:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "12:00" },
  ],
  knowsAbout: ["Industrial pneumatics", "Pneumatic cylinders", "Air cylinders", "Solenoid valves", "FRL units", "Pneumatic fittings", "Pneumatic hose", "Pneumatic cylinder repair"],
};

export const metadata: Metadata = {
  ...englishMetadata(TITLE, DESCRIPTION, "/neumatica", solucion.image),
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [solucion.image] },
};

const DESTACADOS = [
  { href: "/en/pneumatic-cylinders", title: "Custom pneumatic cylinders", desc: "Double-acting and single-acting, compact and ISO, in mm or inches." },
  { href: "/en/pneumatic-valves", title: "Pneumatic valves", desc: "Directional and solenoid: 2/2, 3/2, 5/2 and 5/3." },
  { href: "/en/services", title: "Cylinder repair", desc: "Repair and rebuild." },
  { href: "/en/seals-and-components", title: "Seal kits and rods", desc: "Spare parts to keep your cylinders working." },
];

function Destacado() {
  return (
    <Band tone="dark" labelledBy="neumatica-destacado">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-white lg:aspect-[4/5]">
            <Image src="/products/cilindros-smc.jpg" alt="Catalog image: compact, ISO and guided-rod pneumatic cylinders" fill sizes="(max-width: 1023px) 100vw, 40vw" className="object-contain p-6" />
            <span className="img-note">Catalog image</span>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7">
          <p className="section-kicker">Within pneumatics</p>
          <h2 id="neumatica-destacado" className="section-title text-white">Cylinders, valves and fittings</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#bcc8d2]">Cylinders and valves have their own page, with the details we need to quote them.</p>
          <ul className="mt-8 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            {DESTACADOS.map((d) => (
              <li key={d.href}>
                <Link href={d.href} className="group flex h-full min-h-[96px] flex-col justify-center gap-1 bg-[#0b1016] p-5 transition-colors hover:bg-[#121a22]">
                  <span className="flex items-center justify-between gap-3 text-base font-semibold text-white">{d.title}<ArrowUpRight className="h-4 w-4 shrink-0 text-[#ff5a75] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></span>
                  <span className="text-sm leading-relaxed text-[#a9b7c4]">{d.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Band>
  );
}

function SupplyList() {
  return (
    <Band tone="white" labelledBy="neumatica-suministro">
      <SectionHead kicker="Pneumatics" id="neumatica-suministro" title="What we supply in pneumatics" />
      <ul className="mt-8 grid gap-4 text-base leading-relaxed text-steel-300">
        <li><b className="text-surface">Pneumatic cylinders.</b> Double-acting and single-acting, compact and ISO, in millimeters or inches. Custom-made as well, from a drawing or a sample. <Link href="/en/pneumatic-cylinders" className="text-signal">View cylinders</Link>.</li>
        <li><b className="text-surface">Pneumatic valves and solenoid valves.</b> Directional and solenoid, 2/2, 3/2, 5/2 and 5/3. <Link href="/en/pneumatic-valves" className="text-signal">View valves</Link>.</li>
        <li><b className="text-surface">Air preparation.</b> FRL units, filters, regulators and lubricators. <Link href="/en/pneumatics#frl" className="text-signal">View FRL units</Link>.</li>
        <li><b className="text-surface">Fittings.</b> Push-in (connectors, elbows, tees, flow controls) and <Link href="/en/pneumatics#conexiones-rapidas" className="text-signal">quick couplings</Link> for hose and tools. <Link href="/en/pneumatics#conexiones" className="text-signal">View fittings</Link>.</li>
        <li><b className="text-surface">Pneumatic hose.</b> Polyurethane, nylon and PVC. <Link href="/en/pneumatics#mangueras" className="text-signal">View hose</Link>.</li>
        <li><b className="text-surface">Controls and accessories.</b> Manual valves, silencers and flow controls. Also shock absorbers and vacuum generators. <Link href="/en/pneumatics#controles-neumaticos" className="text-signal">View controls</Link>. <Link href="/en/pneumatics#accesorios" className="text-signal">View accessories</Link>.</li>
        <li><b className="text-surface">Spare parts.</b> Seal kits and chrome rods. <Link href="/en/seals-and-components" className="text-signal">View seals and rods</Link>.</li>
        <li><b className="text-surface">Original parts.</b> We supply original parts by part number, on request.</li>
      </ul>
      <p className="sr-only">{HOURS_EN}</p>
    </Band>
  );
}

export default function EnglishPneumaticsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      <SolucionPage
        locale="en"
        solucion={solucion}
        schemaName={TITLE}
        headline="Looking for a pneumatics supplier in the Dominican Republic?"
        lead={<p>Cylinders, solenoid valves, FRL units, fittings and hose, for private companies and free zones in Santo Domingo. Quote by sending the part number or a photo of the label on WhatsApp or <a href="/correo?lang=en" className="font-semibold text-signal underline decoration-signal underline-offset-4">email</a>.</p>}
        destacado={<><SupplyList /><Destacado /></>}
        faqItems={FAQS}
      />
    </>
  );
}
