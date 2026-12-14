import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqBlock, type Faq } from "@/components/page/FaqBlock";
import { CategoryCarousel } from "@/components/home/CategoryCarousel";
import { ENTREGA_LINEA_EN, ENVIO_FAQ_EN, ENVIO_PAIS_EN, HOURS_EN } from "@/lib/i18n/copy";
import { englishMetadata } from "@/lib/seo";
import { CONTACT } from "@/lib/constants";
import { PRIMARY_LINES_EN } from "@/lib/i18n/nav-en";
import { toEnglish } from "@/lib/i18n/paths";
import { solucionesEn } from "@/lib/i18n/lines-en";
import { whatsappCylinderService, whatsappGeneral, whatsappService } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Reveal } from "@/components/motion/Reveal";
import { CorreoButton } from "@/components/taller/CorreoButton";
import { TaHead, TaLink, TaProductCard, TaSteps } from "@/components/taller/TallerA";

const TITLE = "Industrial supplier in the Dominican Republic: pneumatic cylinders, control, sensors, instrumentation and heating elements · Dynatech";
const DESCRIPTION =
  "Industrial supplier in Santo Domingo. Pneumatic cylinders, valves, FRL units and hose; electrical control, sensors, instrumentation and heating elements. Quote on WhatsApp.";

export const metadata: Metadata = englishMetadata(TITLE, DESCRIPTION, "/", "/hero/suministro-industrial.jpg");

const FAQS: Faq[] = [
  { q: "What should I send?", a: "A photo, a part number, a drawing or a sample." },
  { q: "No reference?", a: "Yes. A photo of the part and of its nameplate." },
  { q: "How do I get a quote?", a: "On WhatsApp, with the message ready." },
  { q: "Cylinders?", a: "Pneumatic and hydraulic. We supply standard ones, and we fabricate and repair custom ones." },
  { q: "Machine shop?", a: "Industrial machine shop: lathe and milling machine. Drawing or sample." },
  { q: "Free zones?", a: "Yes. Private companies and free zones in the country." },
  { q: "What do you supply?", a: "Pneumatic cylinders, valves, FRL units, fittings and hose; electrical control, sensors, instrumentation and heating elements. We also fabricate and repair cylinders, and machine parts on a lathe and a milling machine." },
  { q: "How long does delivery take?", a: ENTREGA_LINEA_EN },
  ENVIO_FAQ_EN,
  { q: "Do you supply free zones?", a: "Yes. We supply free-zone companies across the country and invoice under the free-zone regime. The ITBIS exemption applies according to the customer's free-zone status." },
  { q: "Do you install or program?", a: "No. On those lines we only supply." },
  { q: "Where and when?", a: `${CONTACT.address}. ${HOURS_EN.replace(/ · /g, " ")}.` },
];

const TALLER = [
  { title: "Fabrication", text: "Made to order, even when the original is no longer available.", href: "/en/pneumatic-cylinders", link: "View fabrication", image: "/cilindros/cilindro-fabricado-taller.webp", alt: "Pneumatic cylinder fabricated in the Dynatech shop", fit: "object-contain py-5" },
  { title: "Repair", text: "We take it apart and replace the damaged parts.", href: "/en/services#reparacion", link: "View repair", image: "/cilindros/cilindro-desgastado-taller.webp", alt: "Worn pneumatic cylinder received at the Dynatech shop", fit: "object-contain py-5" },
  { title: "Rebuild", text: "Disassembly, component replacement and assembly.", href: "/en/services#reconstruccion", link: "View rebuilds", image: "/taller/cilindros-fabricados-en-taller.webp", alt: "Pneumatic cylinders fabricated in the Dynatech shop next to the original cylinder used as a sample", fit: "object-cover" },
] as const;

const LINEAS = [
  { href: "/en/sensors", title: "Sensors", text: "Inductive, photoelectric and pressure.", image: "/products/linea-sensores-recorte.webp", alt: "Reference image: inductive sensors" },
  { href: "/en/electrical-control", title: "Electrical control", text: "Contactors, relays and protection.", image: "/products/linea-contactor-recorte.webp", alt: "Reference image: contactor" },
  { href: "/en/electric-heating-elements", title: "Electric heating elements", text: "Cartridge heaters, thermocouples and RTDs.", image: "/products/linea-resistencias-recorte.webp", alt: "Reference image: cartridge heaters" },
  { href: "/en/pneumatics", title: "Pneumatics", text: "Valves, FRL units, fittings and hose.", image: "/products/linea-valvulas-recorte.webp", alt: "Reference image: pneumatic valves" },
  { href: "/en/instrumentation", title: "Instrumentation", text: "Pressure and temperature.", image: "/products/linea-instrumentacion-recorte.webp", alt: "Reference image: pressure gauge and temperature probe" },
] as const;

const PASOS = [
  { title: "You send the details", text: "Photo, part number, drawing or sample." },
  { title: "You receive the quote", text: "Price, lead time and terms." },
  { title: "You confirm", text: "Order, delivery and invoicing." },
];

const LINE_LINKS = [
  { href: "/en/pneumatic-cylinders", label: "Custom pneumatic cylinders" },
  { href: "/en/hydraulic-cylinders", label: "Hydraulic cylinder repair" },
  { href: "/en/industrial-machine-shop", label: "Lathe and milling machine" },
  ...solucionesEn().map((s) => ({ href: toEnglish(`/${s.slug}`), label: s.title })),
];

export default function EnglishHomePage() {
  return (
    <div className="taller-a">
      <nav className="home-lines" aria-label="Main lines">
        <div className="container-max">
          <ol>
            {PRIMARY_LINES_EN.map((line) => (
              <li key={line.href}><Link href={line.href}>{line.label}</Link></li>
            ))}
          </ol>
        </div>
      </nav>
      <CategoryCarousel locale="en" />

      <section className="ta-sec" aria-labelledby="taller-cilindros">
        <div className="container-max">
          <TaHead kicker="Shop" id="taller-cilindros" title="Pneumatic cylinders" aside={<p>Standard cylinders for everyday use, and custom ones we fabricate, repair and rebuild. From a drawing, a sample or measurements, in millimeters or inches.</p>} />
          <ul className="ta-svc">
            {TALLER.map((c) => (
              <li key={c.href} className="ta-card">
                <Link href={c.href}>
                  <span className="ta-card-img"><Image src={c.image} alt={c.alt} fill sizes="(max-width: 767px) 120px, 33vw" className={c.fit} /></span>
                  <span className="ta-card-body">
                    <span className="ta-card-title">{c.title}</span>
                    <span className="ta-card-text">{c.text}</span>
                    <span className="ta-link">{c.link} <span aria-hidden="true">→</span></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="ta-ctas" data-fab-hide="">
            <a href={whatsappCylinderService("en")} target="_blank" rel="noopener" className="ta-btn-red">
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Quote on WhatsApp
              <span className="sr-only">: pneumatic cylinders</span>
            </a>
            <CorreoButton item="Pneumatic cylinder" />
          </div>
          <ul className="ta-notes">
            <li>Send a photo and the nameplate</li>
            <li>Private companies and free zones</li>
            <li>{ENVIO_PAIS_EN}</li>
          </ul>
          <p className="home-sellos">
            <TaLink href="/en/seals-and-components">Custom seals and rods</TaLink>
          </p>
        </div>
      </section>

      <section className="ta-sec is-tint" aria-labelledby="suministro-industrial">
        <div className="container-max">
          <TaHead kicker="Industrial supply" id="suministro-industrial" title="What your plant needs" />
          <ul className="ta-prod">
            {LINEAS.map((l) => <TaProductCard key={l.href} {...l} />)}
          </ul>
          <p className="ta-deliv">{ENTREGA_LINEA_EN}</p>
        </div>
      </section>

      <section className="ta-sec" aria-label="Hydraulic cylinders and machine shop">
        <div className="container-max ta-comp">
          <Reveal className="ta-cx">
            <span className="ta-cx-img"><Image src="/taller/cilindro-hidraulico-fabricado.webp" alt="Hydraulic cylinder fabricated on the lathe at the Dynatech shop" fill sizes="(max-width: 767px) 100vw, 240px" className="object-cover" style={{ objectPosition: "50% 40%" }} /></span>
            <div className="ta-cx-body">
              <p className="ta-eyebrow">Also available</p>
              <h2>Hydraulic cylinders</h2>
              <p>Repair and fabrication. Drawing, photo or sample.</p>
              <div className="ta-cx-links">
                <a href={whatsappService("hidraulico", undefined, "en")} target="_blank" rel="noopener" className="ta-link">Quote on WhatsApp<span className="sr-only">: hydraulic cylinder</span> <span aria-hidden="true">→</span></a>
                <TaLink href="/en/hydraulic-cylinders">View hydraulic cylinders</TaLink>
              </div>
            </div>
          </Reveal>
          <Reveal className="ta-cx" delay={0.06}>
            <span className="ta-cx-img"><Image src="/taller/torno-eje-fresadora.jpg" alt="A shaft being made on the lathe at the Dynatech shop; the milling machine is in the background" fill sizes="(max-width: 767px) 100vw, 240px" className="object-cover" style={{ objectPosition: "50% 45%" }} /></span>
            <div className="ta-cx-body">
              <p className="ta-eyebrow">Also available</p>
              <h2>Industrial machine shop</h2>
              <ul>
                <li><b>Lathe</b> · shafts, bushings, pins</li>
                <li><b>Milling machine</b> · plates, brackets, flanges</li>
              </ul>
              <div className="ta-cx-links">
                <a href={whatsappService("mecanizado", undefined, "en")} target="_blank" rel="noopener" className="ta-link">Quote on WhatsApp<span className="sr-only">: machine shop</span> <span aria-hidden="true">→</span></a>
                <TaLink href="/en/industrial-machine-shop">View the machine shop</TaLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ta-sec is-tint ta-zf" aria-labelledby="zonas-francas">
        <div className="container-max">
          <p className="ta-eyebrow">Free zones</p>
          <h2 id="zonas-francas" className="ta-h2">Supply for free zones</h2>
          <p className="ta-zf-text">We supply free-zone companies across the country. We invoice under the free-zone regime. The ITBIS exemption applies according to the free-zone status of the customer.</p>
          <nav className="ta-index" aria-label="Supply lines and shop">
            <ul>{LINE_LINKS.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </nav>
        </div>
      </section>

      <FaqBlock items={FAQS} kicker="Questions" title="Before you write" tone="white" />

      <TaSteps id="como-cotizar" steps={PASOS} whatsappHref={whatsappGeneral("en")} kicker="How to quote" title="Start with a photo" whatsappLabel="WhatsApp" />
    </div>
  );
}
