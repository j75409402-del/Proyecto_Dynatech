import type { Metadata } from "next";
import { CONTACT } from "@/lib/constants";
import { FaqBlock } from "@/components/page/FaqBlock";
import Link from "next/link";
import { ArrowUpRight, Cog, Ruler } from "lucide-react";
import { englishMetadata } from "@/lib/seo";
import { Reveal } from "@/components/motion/Reveal";
import { QuoteCTA, quoteHref } from "@/components/cta/QuoteCTA";
import { PageHero } from "@/components/page/PageHero";
import { Band, SectionHead, OfferGrid, QuoteButton } from "@/components/page/Blocks";
import { CylinderRelated } from "@/components/industrial/CylinderRelated";
import { ENTREGA_LINEA_EN, ENVIO_FAQ_EN, HOURS_EN } from "@/lib/i18n/copy";

const title = "Cylinder seals in Santo Domingo · Dynatech";
const description = "Seals for pneumatic cylinders in Santo Domingo: kits from 32 to 100 mm, rods and components. Quote with a part number or a photo on WhatsApp or by email.";

export const metadata: Metadata = englishMetadata(title, description, "/sellos-y-componentes");

const BLOQUES = [
  { id: "kits-de-sellos", title: "Seal kits for pneumatic cylinders", desc: "Seal kits for pneumatic cylinders, from 32 to 100 mm.", need: "Barrel diameter, rod diameter and the make on the nameplate.", image: "/products/kits-sello-smc.jpg", imageAlt: "Seal kits for pneumatic cylinders in their bags", item: "Seal kits" },
  { id: "vastagos", icon: Ruler, title: "Rods and chrome bars", desc: "Chrome rods made to measure, with the finish and tolerance of the original.", need: "Diameter and length, a drawing or the sample rod.", item: "Rods and chrome bars" },
  { id: "componentes", icon: Cog, title: "Custom components", desc: "Barrels, caps and pistons made to measure when the original spare is not available.", need: "The original part or the drawing.", item: "Custom components (barrel, cap, piston)" },
];

const MEDIDAS = [
  { pieza: "Seal kit", minimo: "Barrel diameter, rod diameter and the make on the nameplate. From 32 to 100 mm.", ayuda: "A photo of the cylinder nameplate and of the used seals." },
  { pieza: "Rod or chrome bar", minimo: "Diameter and overall length; thread type and length on the end.", ayuda: "The sample rod or a drawing." },
  { pieza: "Barrel", minimo: "Inside diameter and length.", ayuda: "The original barrel or a drawing." },
  { pieza: "Caps", minimo: "Diameter, mounting type and air ports.", ayuda: "The original cap or photos with a size reference." },
  { pieza: "Piston", minimo: "Diameter, width and seal grooves.", ayuda: "The original piston or a drawing." },
];

export default function Page() {
  return (
    <div>
      <PageHero
        locale="en"
        crumbs={[{ label: "Seals and components" }]}
        kicker="Spare parts for pneumatic cylinders"
        title={<>Seal kits and components <span className="text-signal">for pneumatic cylinders</span></>}
        lead={<p>Seals for pneumatic cylinders in Santo Domingo: kits from 32 to 100 mm, chrome rods and custom components. Quote with a part number or a photo on WhatsApp or <a href="/correo?lang=en" className="font-semibold text-signal underline decoration-signal underline-offset-4">email</a>.</p>}
        quoteHref={quoteHref("Seal kits", undefined, "en")}
        secondary={{ href: "#medidas", label: "See which measurements to send" }}
        note="Say whether your measurements are in mm or inches, and the quantity."
        image={{ src: "/products/kit-sello-cilindro-neumatico.jpg", alt: "Seal kit for a pneumatic cylinder", fit: "contain" }}
        trust="lineas"
      />
      <Band tone="light" labelledBy="sellos-oferta">
        <SectionHead kicker="01 · What we quote" id="sellos-oferta" title="Seals, rods and components" intro={<><>Prefer that we change the seals for you? </><Link href="/en/services#cambio-de-sellos" className="inline-flex min-h-10 items-center gap-1 font-semibold text-surface underline decoration-signal underline-offset-4 hover:text-signal">View cylinder repair <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link></>} />
        <OfferGrid quoteLabel="Request a quote" needLabel="We need" items={BLOQUES.map((b) => ({ ...b, quote: quoteHref(b.item, undefined, "en") }))} />
      </Band>
      <Band tone="white" id="medidas" labelledBy="medidas-titulo">
        <SectionHead kicker="02 · To quote" id="medidas-titulo" title="What details and measurements to send" intro="A part number or a photo of the nameplate is enough to start. If you do not have them, these measurements help identify the part." />
        <Reveal>
          <table className="spec-table">
            <caption className="sr-only">Minimum details and extra help to quote each part</caption>
            <thead><tr><th scope="col">Part</th><th scope="col">Minimum details</th><th scope="col">Extra help</th></tr></thead>
            <tbody>
              {MEDIDAS.map((m) => (
                <tr key={m.pieza}><th scope="row">{m.pieza}</th><td data-label="Minimum details">{m.minimo}</td><td data-label="Extra help">{m.ayuda}</td></tr>
              ))}
            </tbody>
          </table>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <QuoteButton href={quoteHref("Seals and components", undefined, "en")} label="Quote on WhatsApp" />
            <p className="text-sm text-steel-300">Always say whether the measurements are in mm or inches.</p>
          </div>
        </Reveal>
      </Band>
      <CylinderRelated current="/sellos-y-componentes" locale="en" />
      <FaqBlock items={[
        { q: "Where do I get seal kits for pneumatic cylinders?", a: "From Dynatech Ingeniería SRL, in Santo Domingo. Seal kits for pneumatic cylinders from 32 to 100 mm. Send the barrel diameter, the rod diameter and the make on the nameplate." },
        { q: "How do I quote seals and components?", a: "On WhatsApp. Attach a photo, a part number or a drawing." },
        { q: "What details?", a: MEDIDAS.map((m) => `${m.pieza}: ${m.minimo}`).join(" ") },
        { q: "Free zones?", a: "Yes. Private companies and free zones." },
        ENVIO_FAQ_EN,
        { q: "Where are you, and what are your hours?", a: `At ${CONTACT.address}. Hours: ${HOURS_EN.replace(/ · /g, " ")}.` },
        { q: "How long does delivery take?", a: ENTREGA_LINEA_EN },
      ]} kicker="Questions" title="About seals and components" tone="light" />
      <QuoteCTA locale="en" eyebrow="Seals · Rods · Components" title="Need seals or a part for your cylinder?" quoteItem="Seal kits" />
    </div>
  );
}
