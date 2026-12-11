import type { Metadata } from "next";
import { Editorial } from "@/components/home/HomeSections";
import { QuoteCTA, quoteHref } from "@/components/cta/QuoteCTA";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { solucionesEn } from "@/lib/i18n/lines-en";
import { toEnglish } from "@/lib/i18n/paths";
import { englishMetadata } from "@/lib/seo";
import { whatsappGeneral } from "@/lib/whatsapp";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = englishMetadata(
  "Applications",
  "Where Dynatech's industrial supply lines are used. Companies and free zones in the Dominican Republic.",
  "/aplicaciones",
);

const FOTO: Record<string, string> = {
  neumatica: "/studio/linea-neumatica.jpg",
  "control-electrico": "/studio/linea-control.jpg",
  sensores: "/studio/linea-sensores.jpg",
  instrumentacion: "/studio/linea-instrumentacion.jpg",
  "resistencias-electricas": "/studio/linea-resistencias.jpg",
};

export default function EnglishApplicationsPage() {
  const lines = solucionesEn();
  const [first, second, ...rest] = lines;
  return (
    <>
      <section className="hero" aria-labelledby="app-hero">
        <div className="hero-media">
          <Image src="/studio/uso-lineas.jpg" alt="Pneumatic assembly on a machine, no brand names" fill priority sizes="100vw" className="hero-photo" />
        </div>
        <div className="hero-copy">
          <Breadcrumbs items={[{ label: "Applications" }]} home={{ label: "Home", href: "/en" }} />
          <p className="hero-kicker">Private companies and free zones</p>
          <h1 id="app-hero">Applications</h1>
          <p className="hero-lead">Where each line is used.</p>
          <a href={whatsappGeneral("en")} target="_blank" rel="noopener" className="btn-primary min-h-12 px-6">Quote on WhatsApp</a>
        </div>
      </section>
      <Editorial id="app-uno" kicker={first.name} title={first.aplicaciones[0]} text={first.short} href={toEnglish(`/${first.slug}`)} quote={quoteHref(first.name, "Industrial supply", "en")} quoteLabel="Quote on WhatsApp" linkLabel="View more" image={FOTO[first.slug]} alt={first.imageAlt} />
      <Editorial id="app-dos" flip kicker={second.name} title={second.aplicaciones[0]} text={second.short} href={toEnglish(`/${second.slug}`)} quote={quoteHref(second.name, "Industrial supply", "en")} quoteLabel="Quote on WhatsApp" linkLabel="View more" image={FOTO[second.slug]} alt={second.imageAlt} />
      <section className="band band-white">
        <div className="container-max">
          <h2 className="section-title">More applications</h2>
          <ul className="industry-grid">
            {rest.map((s) => (
              <li key={s.slug}>
                <Link href={toEnglish(`/${s.slug}`)}>
                  <span className="industry-photo"><Image src={FOTO[s.slug]} alt="" fill sizes="33vw" className="object-cover" /></span>
                  <span className="industry-copy"><strong>{s.aplicaciones[0]}</strong></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <QuoteCTA locale="en" eyebrow="Applications" title="Tell us where the part works" text="Part number, photo or a short description." whatsappHref={whatsappGeneral("en")} />
    </>
  );
}
