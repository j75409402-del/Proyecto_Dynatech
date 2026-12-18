import type { Metadata } from "next";
import { SolucionPage } from "@/components/soluciones/SolucionPage";
import { LineSupply } from "@/components/soluciones/LineSupply";
import { ENTREGA_LINEA_EN, ENVIO_FAQ_EN } from "@/lib/i18n/copy";
import { englishMetadata } from "@/lib/seo";
import { getSolucion } from "@/lib/soluciones";

const solucion = getSolucion("instrumentacion");
const title = "Industrial instrumentation in Santo Domingo · Dynatech";
const description = "Industrial instrumentation in Santo Domingo, Dominican Republic: gauges, transmitters and thermometers. Quote with a part number or a label photo on WhatsApp or by email.";

export const metadata: Metadata = englishMetadata(title, description, "/instrumentacion", solucion.image);

export default function Page() {
  return (
    <SolucionPage
      locale="en"
      solucion={solucion}
      schemaName={title}
      headline="Looking for an instrumentation supplier in the Dominican Republic?"
      lead={<p>Pressure gauges, switches and transmitters, thermometers and thermowells, for plants in the Dominican Republic. Quote by sending the part number or a photo of the label on WhatsApp or <a href="/correo?lang=en" className="font-semibold text-signal underline decoration-signal underline-offset-4">email</a>.</p>}
      destacado={<LineSupply id="instrumentacion-suministro" entrega={ENTREGA_LINEA_EN} kicker="Supply" title="What we supply" linkLabel="View in the catalog" items={[
        { label: "Pressure", text: "Bourdon-tube gauges, pressure switches and transmitters.", href: "/en/instrumentation#presion" },
        { label: "Temperature", text: "Thermometers, pocket thermometers and thermowells.", href: "/en/instrumentation#temperatura" },
        { label: "Thermocouples and RTDs", text: "Type J and K thermocouples, and PT100 RTD probes.", href: "/en/electric-heating-elements#termocuplas", linkText: "View thermocouples and RTDs" },
        { label: "Measurement and control", text: "Temperature controllers for panels.", href: "/en/electrical-control#temporizadores" },
      ]} />}
      faqItems={[
        { q: "What instrumentation do you supply?", a: "Pressure and temperature: gauges, pressure switches and transmitters, thermometers and thermowells. Type J and K thermocouples and PT100 RTD probes are on the heating-elements page." },
        { q: "Do you have J/K thermocouples and PT100 RTDs?", a: "Yes. They are on the electric heating elements page: type J and K thermocouples, and PT100 RTD probes." },
        { q: "Do you calibrate or install?", a: "No. In instrumentation we only supply. No installation, programming, maintenance or commissioning." },
        { q: "How long does delivery take?", a: ENTREGA_LINEA_EN },
        ENVIO_FAQ_EN,
        { q: "Do you serve free zones?", a: "Yes. Private companies and free zones in the country." },
      ]}
    />
  );
}
