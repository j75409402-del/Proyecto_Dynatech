import type { Metadata } from "next";
import Link from "next/link";
import { SolucionPage } from "@/components/soluciones/SolucionPage";
import { LineSupply } from "@/components/soluciones/LineSupply";
import { ENTREGA_LINEA_EN, ENVIO_FAQ_EN } from "@/lib/i18n/copy";
import { englishMetadata } from "@/lib/seo";
import { getSolucion } from "@/lib/soluciones";

const solucion = getSolucion("control-electrico");
const title = "Industrial electrical control in Santo Domingo · Dynatech";
const description = "Industrial controls in Santo Domingo: contactor with thermal overload, breakers and push buttons. Quote with a part number or a label photo on WhatsApp or by email.";

export const metadata: Metadata = englishMetadata(title, description, "/control-electrico", solucion.image);

const supply = { kicker: "Supply", title: "What we supply", linkLabel: "View in the catalog" };

export default function Page() {
  return (
    <SolucionPage
      locale="en"
      solucion={solucion}
      schemaName={title}
      headline="Looking for an electrical control supplier in the Dominican Republic?"
      lead={<p>Industrial controls in Santo Domingo: a contactor with thermal overload, <Link href="/en/circuit-breakers">industrial and DIN-rail breakers</Link>, fuses, push buttons and timers. Quote by sending the part number or a photo of the label on WhatsApp or <a href="/correo?lang=en" className="font-semibold text-signal underline decoration-signal underline-offset-4">email</a>.</p>}
      destacado={<LineSupply id="control-suministro" entrega={ENTREGA_LINEA_EN} {...supply} items={[
        { label: "Contactors and relays", text: "Contactors for motor starting and control, control relays and thermal relays.", href: "/en/electrical-control#contactores-y-reles" },
        { label: "Breakers and protection", text: "Thermal-magnetic breakers, manual starters and circuit protection.", href: "/en/circuit-breakers", linkText: "View breakers" },
        { label: "Fuses and fuse holders", text: "Industrial fuses, NH fuses and fuse bases.", href: "/en/electrical-control#fusibles" },
        { label: "Push buttons, selectors and pilot lights", text: "Pilot devices and signaling for control panels.", href: "/en/electrical-control#mando-y-senalizacion" },
        { label: "Timers, counters and controllers", text: "Timers, counters and temperature controllers for panels.", href: "/en/electrical-control#temporizadores" },
        { label: "Limit switches", text: "Position switches to detect machine travel.", href: "/en/electrical-control#interruptores" },
        { label: "Industrial connectors", text: "Plugs and connectors for equipment in the plant.", href: "/en/electrical-control#conectores" },
      ]} />}
      faqItems={[
        { q: "Where do I buy industrial controls in Santo Domingo?", a: "From Dynatech Ingeniería SRL. Contactors, a contactor with thermal overload, industrial and DIN-rail breakers, fuses and push buttons. Quote with a part number or a photo on WhatsApp or by email." },
        { q: "Do you have a contactor with a thermal overload?", a: "Yes. Contactors for motor starting and thermal relays, by quote. Send the part number or a photo of the label." },
        { q: "Does Dynatech sell contactors and relays in the DR?", a: "Yes. Contactors, control relays and thermal relays, by quote from Santo Domingo." },
        { q: "Do you install or build panels?", a: "No. In electrical control we only supply. No installation, programming, maintenance, panel building or commissioning." },
        { q: "How long does delivery take?", a: ENTREGA_LINEA_EN },
        ENVIO_FAQ_EN,
        { q: "Do you serve free zones?", a: "Yes. Private companies and free zones in the country." },
      ]}
    />
  );
}
