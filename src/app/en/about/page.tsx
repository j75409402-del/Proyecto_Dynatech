import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { englishMetadata } from "@/lib/seo";
import { CONTACT, MAPS_URL, SITE, emailHref } from "@/lib/constants";
import { CallLink, WhatsAppOnlyLink } from "@/components/layout/PhoneLinks";
import { QuoteCTA } from "@/components/cta/QuoteCTA";
import { PageHero } from "@/components/page/PageHero";
import { Band, SectionHead, Steps } from "@/components/page/Blocks";
import { Reveal } from "@/components/motion/Reveal";
import { HOURS_EN } from "@/lib/i18n/copy";
import { solucionesEn } from "@/lib/i18n/lines-en";
import { toEnglish } from "@/lib/i18n/paths";
import { whatsappGeneral } from "@/lib/whatsapp";
import { hoursLines } from "@/components/page/TrustStrip";

export const metadata: Metadata = englishMetadata(
  "About",
  "Meet Dynatech Ingeniería SRL: a B2B industrial supplier and pneumatic cylinder shop in the Dominican Republic.",
  "/nosotros",
);

const TALLER = [
  { href: "/en/services", label: "Pneumatic cylinder repair" },
  { href: "/en/pneumatic-cylinders", label: "Custom pneumatic cylinders" },
  { href: "/en/seals-and-components", label: "Seals and components" },
  { href: "/en/hydraulic-cylinders", label: "Hydraulic cylinders" },
  { href: "/en/industrial-machine-shop", label: "Industrial machine shop" },
];

const PROCESO = [
  { title: "You share what you need", text: "Reference, photos, drawing, sample or measurements, on WhatsApp." },
  { title: "You receive the quote", text: "With availability, price, terms and lead time confirmed." },
  { title: "You confirm the purchase order", text: "You place the order on the terms we agreed." },
  { title: "We coordinate your order", text: "We coordinate supply, delivery and invoicing according to the quote." },
];

const PRINCIPIOS = [
  { title: "From your equipment data", body: "We review each request with the reference, photos, drawing or sample you send, before we quote." },
  { title: "Made to order", body: "We work from what you have. If the original cylinder spare no longer exists, we fabricate the component." },
  { title: "Commercial support", body: "From Santo Domingo, we handle industrial requests on WhatsApp and email, by quote and order." },
];

export default function EnglishAboutPage() {
  return (
    <>
      <PageHero
        locale="en"
        crumbs={[{ label: "About" }]}
        kicker={`${SITE.legalName} · ${CONTACT.locality}`}
        title="Industrial supply"
        lead={<p>By quote. Cylinders, machine-shop work and components.</p>}
        quoteHref={whatsappGeneral("en")}
        secondary={{ href: "#company", label: "Company details" }}
        note="Specifications, quote and delivery."
        image={{ src: "/products/cilindros-neumaticos.jpg", alt: "Reference image: pneumatic cylinders of different types and sizes", fit: "contain" }}
        caption={{ text: "Industrial supply · Pneumatics specialists" }}
        trust="lineas"
      />
      <Band tone="light" labelledBy="que-hacemos">
        <SectionHead kicker="01 · What we do" id="que-hacemos" title="Industrial supply and shop work" intro="We serve private companies and free zones in the Dominican Republic." />
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full border border-black/10 bg-white p-6 sm:p-8">
              <h3 className="text-xl font-semibold">Industrial supply</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-steel-300">Components for maintenance and automation, quoted from a reference or a photo.</p>
              <ul className="mt-6 grid border-t border-black/10">
                {solucionesEn().map((s) => (
                  <li key={s.slug} className="border-b border-black/10"><Link href={toEnglish(`/${s.slug}`)} className="group flex min-h-12 items-center justify-between gap-3 text-[15px] hover:text-signal"><span className="flex items-center gap-3"><s.icon className="h-4 w-4 text-signal" aria-hidden="true" />{s.name}</span><ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link></li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal className="h-full">
            <div className="h-full bg-[#0b1016] p-6 text-white sm:p-8">
              <h3 className="text-xl font-semibold">Shop</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#bcc8d2]">Repair, rebuild and fabrication of pneumatic cylinders, seals and components, and complementary services.</p>
              <ul className="mt-6 grid border-t border-white/10">
                {TALLER.map((t) => (
                  <li key={t.href} className="border-b border-white/10"><Link href={t.href} className="group flex min-h-12 items-center justify-between gap-3 text-[15px] hover:text-[#ff5a75]">{t.label}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link></li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Band>
      <Band tone="white" labelledBy="como-trabajamos">
        <SectionHead kicker="02 · How we work" id="como-trabajamos" title="By quote, step by step" />
        <Steps items={PROCESO} />
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {PRINCIPIOS.map((p) => (
            <Reveal key={p.title} className="border-l-2 border-signal pl-6">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-steel-300">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Band>
      <Band tone="light" id="company" labelledBy="empresa-titulo">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="section-kicker">03 · Company details</p>
            <h2 id="empresa-titulo" className="section-title">Where we are</h2>
          </div>
          <dl className="fact-list lg:col-span-8">
            <div><dt>Legal name</dt><dd>{SITE.legalName}</dd></div>
            <div><dt>RNC</dt><dd>{SITE.rnc}</dd></div>
            <div><dt>{MAPS_URL ? "Address" : "Business location"}</dt><dd>{CONTACT.address}{MAPS_URL && (<a href={MAPS_URL} target="_blank" rel="noopener" className="contact-map">Directions <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>)}</dd></div>
            <div><dt>Business hours</dt><dd>{hoursLines(HOURS_EN).map((l) => <span key={l} className="block">{l}</span>)}</dd></div>
            <div><dt>WhatsApp</dt><dd><WhatsAppOnlyLink locale="en" /></dd></div>
            <div><dt>Calls</dt><dd><CallLink locale="en" /></dd></div>
            <div><dt>Email</dt><dd><a href={emailHref({ lang: "en" })} className="[overflow-wrap:anywhere]">{CONTACT.email}</a></dd></div>
          </dl>
        </div>
      </Band>
      <QuoteCTA locale="en" eyebrow="B2B industrial supplier" title="What does your plant need?" text="Send the part number, a photo, the drawing or a description and we will quote it." whatsappHref={whatsappGeneral("en")} />
    </>
  );
}
