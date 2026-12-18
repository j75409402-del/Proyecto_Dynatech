import type { Metadata } from "next";
import { SolucionPage } from "@/components/soluciones/SolucionPage";
import { LineSupply } from "@/components/soluciones/LineSupply";
import { Band, SectionHead, OfferGrid } from "@/components/page/Blocks";
import { quoteHref } from "@/components/cta/QuoteCTA";
import { ENTREGA_LINEA_EN, ENVIO_FAQ_EN } from "@/lib/i18n/copy";
import { englishMetadata } from "@/lib/seo";
import { getSolucion } from "@/lib/soluciones";

const COMUNES = [
  { id: "inductivo", title: "Inductive proximity", desc: "M8 to M30, PNP or NPN, NO/NC, with cable or M12 connector.", image: "/grid/sensor-inductivo.jpg", imageAlt: "Cylindrical threaded inductive proximity sensor, no brand names" },
  { id: "capacitivo", title: "Capacitive", desc: "Plastic face. Detects metals and non-metal materials.", image: "/grid/sensor-capacitivo.jpg", imageAlt: "Threaded capacitive sensor with a plastic face, no brand names" },
  { id: "difuso", title: "Diffuse photoelectric", desc: "Emitter and receiver in the same housing.", image: "/grid/sensor-foto-difuso.jpg", imageAlt: "Diffuse photoelectric sensor with one lens, no brand names" },
  { id: "barrera", title: "Through-beam photoelectric", desc: "One emitter and one receiver, facing each other.", image: "/grid/sensor-foto-barrera.jpg", imageAlt: "Through-beam photoelectric sensor pair, no brand names" },
  { id: "retro", title: "Retro-reflective photoelectric", desc: "The sensor and a separate reflector.", image: "/grid/sensor-foto-retro.jpg", imageAlt: "Retro-reflective photoelectric sensor next to a reflector, no brand names" },
  { id: "fibra", title: "Fiber optic", desc: "Amplifier with two fibers and heads.", image: "/grid/sensor-fibra.jpg", imageAlt: "Fiber-optic amplifier with two heads, no brand names" },
  { id: "final", title: "Limit switch", desc: "Roller lever for machine travel.", image: "/grid/sensor-final-carrera.jpg", imageAlt: "Limit switch with a roller lever, no brand names" },
  { id: "ultrasonico", title: "Ultrasonic", desc: "Transducer face, for non-contact distance.", image: "/grid/sensor-ultrasonico.jpg", imageAlt: "Ultrasonic sensor with a mesh face, no brand names" },
  { id: "magnetico", title: "Magnetic, for cylinders", desc: "Slot sensor for piston position.", image: "/grid/sensor-magnetico-cilindro.jpg", imageAlt: "Cylinder slot magnetic sensor, no brand names" },
  { id: "presion", title: "Pressure", desc: "Pressure switches and transmitters.", image: "/grid/sensor-presion.jpg", imageAlt: "Steel pressure transmitter, no brand names" },
  { id: "temperatura", title: "Temperature", desc: "Type J and K thermocouples, and PT100 RTD probes.", image: "/grid/sensor-temperatura.jpg", imageAlt: "Thermocouple and RTD probe, no brand names" },
];

const HERO = "/sensores/sensores-inductivos.webp";
const HERO_ALT = "Industrial inductive proximity sensors in several sizes";
const solucion = getSolucion("sensores");
const title = "Industrial sensors in Santo Domingo · Dynatech";
const description = "Industrial inductive, capacitive and photoelectric sensors, limit switches and proximity sensors in Santo Domingo. Quote with a part number or a label photo on WhatsApp or by email.";

export const metadata: Metadata = {
  ...englishMetadata(title, description, "/sensores", HERO),
  openGraph: { title, description, url: "/en/sensors", images: [{ url: HERO, alt: HERO_ALT }] },
};

export default function Page() {
  return (
    <SolucionPage
      locale="en"
      solucion={solucion}
      schemaName={title}
      heroImage={{ src: HERO, alt: HERO_ALT, fit: "cover" }}
      headline="Looking for an industrial sensor supplier in the Dominican Republic?"
      lead={<p>Inductive, capacitive and photoelectric sensors, limit switches and proximity sensors, for plants in the Dominican Republic. Quote by sending the part number or a photo of the label on WhatsApp or <a href="/correo?lang=en" className="font-semibold text-signal underline decoration-signal underline-offset-4">email</a>.</p>}
      destacado={
        <>
          <Band tone="white" id="sensores-comunes" labelledBy="sensores-comunes-titulo">
            <SectionHead kicker="The most common" id="sensores-comunes-titulo" title="Industrial sensors" intro="The model is confirmed with the part number or a photo of the label." />
            <OfferGrid columns={3} quoteLabel="Request a quote" items={COMUNES.map((s) => ({ ...s, quote: quoteHref(s.title, "Sensors", "en") }))} />
          </Band>
          <Band tone="light" labelledBy="fotoelectricos-lineas-titulo">
            <SectionHead kicker="Production lines" id="fotoelectricos-lineas-titulo" title="Photoelectric sensors for production lines" intro="Diffuse, through-beam and retro-reflective, to detect presence on the line. The model is confirmed with the part number or a photo of the label." />
          </Band>
          <LineSupply id="sensores-suministro" entrega={ENTREGA_LINEA_EN} kicker="Supply" title="What we supply" linkLabel="View in the catalog" items={[
            { label: "Inductive sensors", text: "M8 to M30, PNP or NPN, NO/NC, with cable or M12 connector.", href: "/en/sensors#inductivos" },
            { label: "Capacitive sensors", text: "They detect metal and non-metal materials.", href: "/en/sensors#capacitivos" },
            { label: "Photoelectric sensors and photocells", text: "Diffuse, through-beam, retro-reflective and fiber-optic.", href: "/en/sensors#fotoelectricos" },
            { label: "Limit switches", text: "Roller lever for machine travel.", href: "/en/sensors#sensores-comunes" },
            { label: "Ultrasonic", text: "Transducer face, for non-contact distance.", href: "/en/sensors#sensores-comunes" },
            { label: "Magnetic sensors", text: "Slot type, for piston position in cylinders.", href: "/en/sensors#magneticos" },
            { label: "Pressure sensors", text: "Switches and transmitters to monitor pressure.", href: "/en/sensors#presion" },
            { label: "Temperature sensors", text: "Type J and K thermocouples, and PT100 RTD probes.", href: "/en/electric-heating-elements#termocuplas" },
            { label: "Amplifiers and accessories", text: "Modules, connectors, cables and mounts.", href: "/en/sensors#accesorios" },
            { label: "Original parts", text: "We supply original products by part number.", href: "/en/sensors#sensores-suministro", linkText: "View supply" },
          ]} />
        </>
      }
      faqItems={[
        { q: "Where do I buy industrial sensors in Santo Domingo?", a: "From Dynatech Ingeniería SRL. Inductive, capacitive and photoelectric sensors, limit switches and proximity sensors, plus pressure. Quote with the part number or a photo of the label on WhatsApp or by email." },
        { q: "Where do I buy inductive and photoelectric sensors in Santo Domingo?", a: "You can buy inductive and photoelectric sensors in Santo Domingo from Dynatech Ingeniería SRL. Photoelectric sensors for production lines include diffuse, through-beam and retro-reflective." },
        { q: "Which sensors do you supply?", a: "Inductive from M8 to M30, PNP or NPN, NO/NC and M12 connector; capacitive; diffuse, through-beam, retro-reflective and fiber-optic photoelectric; limit switches; ultrasonic; magnetic cylinder sensors; pressure switches and transmitters; J and K thermocouples and PT100 RTDs." },
        { q: "Do you install or program?", a: "No. For sensors we only supply. No installation, programming, maintenance or commissioning." },
        { q: "How long does delivery take?", a: ENTREGA_LINEA_EN },
        ENVIO_FAQ_EN,
        { q: "Do you serve free zones?", a: "Yes. Private companies and free zones in the country." },
      ]}
    />
  );
}
