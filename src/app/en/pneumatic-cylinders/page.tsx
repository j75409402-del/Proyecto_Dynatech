import { ServiceAvailabilityNotice } from "@/components/page/ServiceAvailabilityNotice";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AREA_SERVED_RD_EN, englishMetadata } from "@/lib/seo";
import { Reveal } from "@/components/motion/Reveal";
import { quoteHref } from "@/components/cta/QuoteCTA";
import { whatsappService } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CylinderRelated } from "@/components/industrial/CylinderRelated";
import { TaHead, TaHero, TaLink, TaProductCard, TaSteps } from "@/components/taller/TallerA";
import { CONTACT, SITE } from "@/lib/constants";
import { ENTREGA_LINEA_EN, ENVIO_FAQ_EN, ENVIO_PAIS_EN, HOURS_EN } from "@/lib/i18n/copy";
import { FaqBlock, type Faq } from "@/components/page/FaqBlock";

const title = "Pneumatic and air cylinders in Santo Domingo";
const description =
  "Pneumatic cylinders and air cylinders in Santo Domingo: standard supply, custom fabrication, repair and rebuilds. Quote with a part number or a photo on WhatsApp or by email.";

export const metadata: Metadata = englishMetadata(title, description, "/cilindros-neumaticos");

const TIPOS = [
  { title: "Double-acting", desc: "Extend and retract with air." },
  { title: "Single-acting", desc: "Spring return." },
  { title: "Compact", desc: "For tight spaces." },
  { title: "ISO", desc: "ISO standard cylinders." },
  { title: "Tie-rod", desc: "Tie-rod cylinder." },
  { title: "Mini round", desc: "Small round cylinder." },
  { title: "Guided", desc: "Cylinder with a guide." },
  { title: "Metric and inch", desc: "Bore and stroke in both systems." },
  { title: "Custom-made", desc: "Specials, from a drawing or a sample." },
];

const NECESITAMOS = [
  { title: "Drawing", desc: "A drawing or technical sketch of the part." },
  { title: "Sample", desc: "The cylinder or the original component." },
  { title: "Measurements", desc: "Bore and stroke, at a minimum." },
  { title: "Photos", desc: "Of the cylinder, its nameplate and its mounting." },
  { title: "Part number", desc: "The cylinder reference, if you have it." },
];

const COMPONENTES_CIL = [
  { href: "/en/seals-and-components#kits-de-sellos", title: "Seal kits", text: "For repair and maintenance.", image: "/products/kit-sellos-recorte.webp", alt: "Reference image: seal kit for a pneumatic cylinder", imgClass: "p-5" },
  { href: "/en/seals-and-components#vastagos", title: "Custom chrome rods", text: "With the finish and tolerance of the original.", image: "/products/vastago-cromado-cilindro-neumatico.webp", alt: "Chrome rod for a pneumatic cylinder, with a thread and nut on the end", imgClass: "p-4" },
];

const PASOS = [
  { title: "You send the details", text: "Drawing, sample, measurements or photos." },
  { title: "You receive the quote", text: "Price, lead time and terms." },
  { title: "You confirm", text: "Order, delivery and invoicing." },
];

const EMBARCACIONES =
  "At Dynatech we repair and rebuild pneumatic cylinders for boats in our Santo Domingo shop. We look at each cylinder and replace worn seals and components so it works correctly again. If the part cannot be recovered, we fabricate a new one to the same specifications. Send us a photo or the cylinder measurements on WhatsApp and we will confirm the scope and the lead time.";

const FAQS: Faq[] = [
  { q: "Where can I buy pneumatic cylinders in Santo Domingo?", a: "You can buy pneumatic cylinders in Santo Domingo from Dynatech Ingeniería SRL. We supply the common standard types — ISO, tie-rod, compact, mini round and guided — and we also fabricate custom cylinders." },
  { q: "Do you supply air cylinders?", a: "Yes. Air cylinders are pneumatic cylinders: double-acting and single-acting, compact, ISO, tie-rod, mini and guided. Quote with a part number or a photo on WhatsApp or by email." },
  { q: "Do you supply standard cylinders and custom ones?", a: "Yes. We supply standard pneumatic cylinders, the basic ones plants use every day, and we also fabricate, repair and rebuild cylinders made to order from a drawing, a sample or your measurements." },
  { q: "What do I need to send?", a: "Any of these is enough to start: a drawing, a sample, measurements, photos or the part number. Minimum: bore x stroke, or a photo of the cylinder and its nameplate." },
  { q: "Do you fabricate in millimeters and inches?", a: "Yes. We fabricate the cylinder from your drawing, a sample or your measurements, in millimeters or inches." },
  { q: "Can you make it if the original is no longer available?", a: "Yes. We fabricate complete custom cylinders, even when the original is no longer available." },
  { q: "What if my cylinder is damaged?", a: "We repair or rebuild it: disassembly, replacement of the damaged components and assembly. See the cylinder repair page." },
  { q: "Do you repair pneumatic cylinders for boats?", a: EMBARCACIONES },
  { q: "Do you work with private companies and free zones?", a: "Yes. We take requests from private-sector companies and from free zones in the Dominican Republic." },
  { q: "Can you supply original cylinders by part number?", a: "Yes. We supply original parts by part number, on request." },
  { q: "How long does delivery take?", a: ENTREGA_LINEA_EN },
  ENVIO_FAQ_EN,
  { q: "Where are you, and what are your hours?", a: `At ${CONTACT.address}. Hours: ${HOURS_EN.replace(/ · /g, " ")}.` },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: title,
  serviceType: "Supply, fabrication, repair and rebuild of pneumatic cylinders",
  provider: { "@id": `${SITE.url}/#business` },
  areaServed: AREA_SERVED_RD_EN,
  url: `${SITE.url}/en/pneumatic-cylinders`,
  description,
};

export default function EnglishPneumaticCylindersPage() {
  const fabricar = whatsappService("neumatico-fabricar", undefined, "en");
  const embarcacion = whatsappService("neumatico-reparar", "Boat pneumatic cylinder", "en");
  return (
    <div className="taller-a">
      <ServiceAvailabilityNotice service={"pneumatic-cylinders"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <div className="ta-crumb"><div className="container-max"><Breadcrumbs items={[{ label: "Pneumatic cylinders" }]} home={{ label: "Home", href: "/en" }} /></div></div>

      <div id="cilindro-producto">
        <TaHero
          id="cilindros-hero-title"
          kicker="Supply · Fabrication · Repair · Rebuild"
          title={<>Pneumatic cylinders, <span>standard and custom.</span></>}
          lead="We supply the common standard cylinders, and we fabricate, repair and rebuild custom ones. From a drawing, a sample or measurements. In millimeters or inches."
          whatsappHref={fabricar}
          whatsappLabel="Quote on WhatsApp"
          correoItem="Pneumatic cylinder"
          notes={["Even when the original is no longer available", ENVIO_PAIS_EN]}
          image="/cilindros/cilindros-fabricados-detalle.webp"
          imageAlt="New pneumatic cylinders fabricated in the Dynatech shop next to the rusted cylinder used as a sample"
          caption="Cylinders fabricated in our shop"
          objectPosition="50% 70%"
        />
      </div>

      <section className="ta-sec" aria-labelledby="tipos-cilindro">
        <div className="container-max">
          <TaHead kicker="Standard and custom" id="tipos-cilindro" title="Cylinder types" aside={<p>If you do not see yours, send a photo with the nameplate.</p>} />
          <div className="ta-types">
            <span className="ta-types-pic"><Image src="/cilindros/cilindro-fabricado-taller.webp" alt="Tie-rod pneumatic cylinder fabricated in the Dynatech shop" fill sizes="340px" className="object-contain p-8" /></span>
            <ul className="ta-tg">
              {TIPOS.map((t, i) => (
                <li key={t.title}><i>{String(i + 1).padStart(2, "0")}</i><b>{t.title}</b><span>{t.desc}</span></li>
              ))}
            </ul>
          </div>
          <p className="ta-intro">You can buy pneumatic cylinders in Santo Domingo from Dynatech Ingeniería SRL. We supply the common standard types — ISO, tie-rod, compact, mini round and guided — and we also fabricate from your drawing, a sample or your measurements. Original parts are supplied by part number. They are also called air cylinders. Quote by sending the part number or a photo of the label on WhatsApp or <a href="/correo?lang=en">email</a>, from Santo Domingo, Dominican Republic. If the cylinder is damaged, see <Link href="/en/services">pneumatic cylinder repair</Link>.</p>
        </div>
      </section>

      <section className="ta-sec is-tint" id="cilindro-aplicacion" aria-labelledby="para-cotizar">
        <div className="container-max">
          <TaHead kicker="To quote" id="para-cotizar" title="Send any of these details" />
          <ul className="ta-need">
            {NECESITAMOS.map((n, i) => (
              <li key={n.title}><i>{String(i + 1).padStart(2, "0")}</i><b>{n.title}</b><span>{n.desc}</span></li>
            ))}
          </ul>
          <p className="ta-min">Minimum: bore x stroke, or a photo of the cylinder and its nameplate.</p>
          <p className="ta-std">Looking for a standard cylinder? Send the part number or the measurements and we will confirm availability. <a href={quoteHref("Standard pneumatic cylinder", undefined, "en")} target="_blank" rel="noopener" className="ta-link"><WhatsAppIcon className="h-4 w-4" />Quote on WhatsApp<span className="sr-only">: standard pneumatic cylinder</span></a></p>
          <p className="ta-deliv">{ENTREGA_LINEA_EN}</p>
        </div>
      </section>

      <section className="ta-sec" aria-labelledby="reparacion-cilindro">
        <div className="container-max ta-rep">
          <Reveal className="ta-rep-pic">
            <Image src="/cilindros/cilindro-desgastado-taller.webp" alt="Worn pneumatic cylinder received at the Dynatech shop" fill sizes="(max-width: 767px) 100vw, 55vw" className="object-contain p-6" />
          </Reveal>
          <div>
            <p className="ta-eyebrow">Is your cylinder damaged?</p>
            <h2 id="reparacion-cilindro" className="ta-h2">We repair it or we rebuild it</h2>
            <ol className="ta-proc">
              <li>Disassembly and diagnosis</li>
              <li>Replacement of damaged components</li>
              <li>Assembly to the right tolerances</li>
            </ol>
            <div className="ta-ctas" data-fab-hide="">
              <a href={whatsappService("neumatico-reparar", undefined, "en")} target="_blank" rel="noopener" className="ta-btn-red"><WhatsAppIcon className="h-[18px] w-[18px]" />Quote on WhatsApp<span className="sr-only">: pneumatic cylinder repair</span></a>
              <TaLink href="/en/services">View cylinder repair</TaLink>
            </div>
          </div>
        </div>
      </section>

      <section className="ta-sec is-tint" id="embarcaciones" aria-labelledby="reparacion-embarcaciones">
        <div className="container-max">
          <p className="ta-eyebrow">Boats</p>
          <h2 id="reparacion-embarcaciones" className="ta-h2">Pneumatic cylinder repair for boats</h2>
          <p className="ta-intro">{EMBARCACIONES}</p>
          <div className="ta-ctas" data-fab-hide="">
            <a href={embarcacion} target="_blank" rel="noopener" className="ta-btn-red"><WhatsAppIcon className="h-[18px] w-[18px]" />Quote on WhatsApp<span className="sr-only">: boat pneumatic cylinder</span></a>
          </div>
        </div>
      </section>

      <section className="ta-sec" id="interior-cilindro" aria-labelledby="componentes-cilindro">
        <div className="container-max">
          <TaHead kicker="Components" id="componentes-cilindro" title="Seals, rods and parts" aside={<TaLink href="/en/seals-and-components">View seals and components</TaLink>} />
          <ul className="ta-parts">
            {COMPONENTES_CIL.map((c) => <TaProductCard key={c.href} {...c} />)}
            <li className="ta-pc">
              <Link href="/en/seals-and-components#componentes">
                <span className="ta-pc-img is-photo"><Image src="/taller/torno-pieza-larga-polipasto.jpg" alt="A long part mounted on the lathe at the Dynatech shop" fill sizes="(max-width: 767px) 100vw, 33vw" className="object-cover" style={{ objectPosition: "50% 62%" }} /></span>
                <span className="ta-pc-body"><span className="ta-pc-title">Custom components</span><span className="ta-pc-text">Barrel, cap and piston.</span></span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <CylinderRelated current="/cilindros-neumaticos" locale="en" />

      <FaqBlock items={FAQS} kicker="Questions" title="About standard and custom cylinders" tone="white" />

      <TaSteps id="como-cotizar-cilindro" steps={PASOS} whatsappHref={fabricar} correoItem="Pneumatic cylinder" kicker="How to quote" title="Start with a photo" whatsappLabel="WhatsApp" />
    </div>
  );
}
