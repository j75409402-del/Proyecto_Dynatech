import type { Metadata } from "next";
import Link from "next/link";
import { type Faq } from "@/components/page/FaqBlock";
import { HomeCorporate } from "@/components/home/HomeCorporate";
import { HomeLower } from "@/components/home/HomeLower";
import { ENTREGA_LINEA_EN, ENVIO_FAQ_EN, ENVIO_PAIS_EN } from "@/lib/i18n/copy";
import { englishMetadata } from "@/lib/seo";
import { PRIMARY_LINES_EN } from "@/lib/i18n/nav-en";
import { whatsappCylinderService } from "@/lib/whatsapp";
import { CorreoButton } from "@/components/taller/CorreoButton";

const TITLE = "Industrial supplier in Santo Domingo: pneumatic cylinders · Dynatech";
const DESCRIPTION =
  "Industrial supplier in Santo Domingo. Pneumatic cylinders, valves, FRL units and hose; electrical control, sensors, instrumentation and heating elements. Quote on WhatsApp.";

export const metadata: Metadata = englishMetadata(TITLE, DESCRIPTION, "/", "/hero/suministro-industrial.jpg");

/** Six high-intent questions. FAQPage JSON-LD is built from this same list. */
const FAQS: Faq[] = [
  { q: "What should I send for a quote?", a: "A photo of the nameplate, a part number, a drawing or a sample." },
  { q: "Can I request a quote without a reference or part number?", a: "Yes. Send a photo of the part and of its nameplate." },
  { q: "Do you fabricate and repair cylinders?", a: "Yes. We fabricate, repair and rebuild pneumatic cylinders in the Santo Domingo shop. We also repair and fabricate hydraulic cylinders." },
  { q: "Do you supply free zones?", a: "Yes. We supply free-zone companies across the country and invoice under the free-zone regime. The ITBIS exemption applies according to the customer's free-zone status." },
  { q: "How long does delivery take, and do you ship in the Dominican Republic?", a: `${ENTREGA_LINEA_EN} ${ENVIO_FAQ_EN.a}` },
  { q: "Do you machine parts on a lathe and a milling machine?", a: "Yes. The industrial machine shop works with a lathe and a milling machine, from a drawing or a sample." },
];

export default function EnglishHomePage() {
  return (
    <>
      <HomeCorporate locale="en" />
      <HomeLower
        locale="en"
        faqs={FAQS}
        repairLink={<Link href="/en/services">Pneumatic cylinder repair</Link>}
        cylinderQuoteHref={whatsappCylinderService("en")}
        correo={<CorreoButton item="Pneumatic cylinder" className="hc-btn hc-btn-line" />}
        primaryCylinderLabel={PRIMARY_LINES_EN[0].label}
        envioPais={ENVIO_PAIS_EN}
        entregaLinea={ENTREGA_LINEA_EN}
      />
    </>
  );
}
