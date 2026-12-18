import type { Metadata } from "next";
import { SolucionPage } from "@/components/soluciones/SolucionPage";
import { LineSupply } from "@/components/soluciones/LineSupply";
import { ENTREGA_LINEA_EN, ENVIO_FAQ_EN } from "@/lib/i18n/copy";
import { englishMetadata } from "@/lib/seo";
import { getSolucion } from "@/lib/soluciones";

const solucion = getSolucion("resistencias-electricas");
const title = "Industrial heating elements in Santo Domingo · Dynatech";
const description = "Industrial heater fabrication in Santo Domingo: cartridge, band and tubular heaters. Quote on WhatsApp or by email.";

export const metadata: Metadata = englishMetadata(title, description, "/resistencias-electricas", solucion.image);

export default function Page() {
  return (
    <SolucionPage
      locale="en"
      solucion={solucion}
      schemaName={title}
      headline="Looking for an electric heating element supplier in the Dominican Republic?"
      lead={<p>Cartridge, band and tubular heaters, J and K thermocouples and PT100 RTD probes. Custom sizes are sourced or made to order. Quote on WhatsApp or <a href="/correo?lang=en" className="font-semibold text-signal underline decoration-signal underline-offset-4">email</a>.</p>}
      destacado={<LineSupply id="resistencias-suministro" entrega={ENTREGA_LINEA_EN} kicker="Supply" title="What we supply" linkLabel="View on this page" items={[
        { label: "Cartridge heaters", text: "For heating barrels on plastic injection machines.", href: "/en/electric-heating-elements#cartucho" },
        { label: "Band heaters", text: "Also called heat bands. By quote.", href: "/en/electric-heating-elements#resistencias-suministro", linkText: "View on this page" },
        { label: "Tubular heaters", text: "By quote.", href: "/en/electric-heating-elements#resistencias-suministro", linkText: "View on this page" },
        { label: "Thermocouples", text: "Type J and K, plain and threaded, with their connectors.", href: "/en/electric-heating-elements#termocuplas" },
        { label: "RTD probes", text: "PT100, for temperature on equipment and processes.", href: "/en/electric-heating-elements#rtd" },
        { label: "Resistance wire", text: "Resistance wire and flat heaters.", href: "/en/electric-heating-elements#alambre" },
        { label: "Made to specification", text: "We source them or have them made. Send voltage, power, dimensions or a sample.", href: "/en/electric-heating-elements#a-la-medida" },
      ]} />}
      faqItems={[
        { q: "Do you handle industrial heater fabrication?", a: "Custom sizes are sourced or made to order. Send voltage, power, dimensions or a sample. Cartridge, band and tubular heaters too." },
        { q: "What if the heater is custom?", a: "We source it or have it made. Send voltage, power, dimensions or a sample and we will quote it." },
        { q: "Do you supply thermocouples and RTDs?", a: "Yes. Type J and K thermocouples, and PT100 RTD probes, by quote." },
        { q: "How long does delivery take?", a: ENTREGA_LINEA_EN },
        ENVIO_FAQ_EN,
        { q: "Do you serve free zones?", a: "Yes. Private companies and free zones in the country." },
      ]}
    />
  );
}
