import type { Metadata } from "next";
import { SolucionPage } from "@/components/soluciones/SolucionPage";
import { LineSupply } from "@/components/soluciones/LineSupply";
import { Band, SectionHead, OfferGrid } from "@/components/page/Blocks";
import { quoteHref } from "@/components/cta/QuoteCTA";
import { ENTREGA_LINEA, ENVIO_FAQ } from "@/lib/entrega";
import { alternatesFor } from "@/lib/i18n/paths";
import { getSolucion } from "@/lib/soluciones";

const COMUNES = [
  { id: "inductivo", title: "Proximidad inductiva", desc: "De M8 a M30, PNP o NPN, NO/NC, con cable o conector M12.", image: "/grid/sensor-inductivo.jpg", imageAlt: "Sensor inductivo de proximidad, cilíndrico y roscado, sin marcas" },
  { id: "capacitivo", title: "Capacitivo", desc: "Cara plástica. Detecta metales y materiales no metálicos.", image: "/grid/sensor-capacitivo.jpg", imageAlt: "Sensor capacitivo de cuerpo roscado y cara plástica, sin marcas" },
  { id: "difuso", title: "Fotoeléctrico difuso", desc: "Emisor y receptor en la misma caja.", image: "/grid/sensor-foto-difuso.jpg", imageAlt: "Sensor fotoeléctrico difuso, con una lente, sin marcas" },
  { id: "barrera", title: "Fotoeléctrico de barrera", desc: "Un emisor y un receptor, enfrentados.", image: "/grid/sensor-foto-barrera.jpg", imageAlt: "Par de sensores fotoeléctricos de barrera, sin marcas" },
  { id: "retro", title: "Fotoeléctrico retrorreflectivo", desc: "El sensor y un reflector aparte.", image: "/grid/sensor-foto-retro.jpg", imageAlt: "Sensor fotoeléctrico retrorreflectivo junto a un reflector, sin marcas" },
  { id: "fibra", title: "Fibra óptica", desc: "Amplificador con dos fibras y cabezales.", image: "/grid/sensor-fibra.jpg", imageAlt: "Amplificador de fibra óptica con dos cabezales, sin marcas" },
  { id: "final", title: "Final de carrera", desc: "Palanca de rodillo para el recorrido de la máquina.", image: "/grid/sensor-final-carrera.jpg", imageAlt: "Final de carrera con palanca de rodillo, sin marcas" },
  { id: "ultrasonico", title: "Ultrasónico", desc: "Cara con transductor, para detectar distancia sin contacto.", image: "/grid/sensor-ultrasonico.jpg", imageAlt: "Sensor ultrasónico con cara de malla, sin marcas" },
  { id: "magnetico", title: "Magnético para cilindro", desc: "Sensor de ranura para la posición del pistón.", image: "/grid/sensor-magnetico-cilindro.jpg", imageAlt: "Sensor magnético de ranura para cilindro, sin marcas" },
  { id: "presion", title: "Presión", desc: "Switches y transmisores de presión.", image: "/grid/sensor-presion.jpg", imageAlt: "Transmisor de presión de acero, sin marcas" },
  { id: "temperatura", title: "Temperatura", desc: "Termocuplas tipo J y K, y sondas RTD PT100.", image: "/grid/sensor-temperatura.jpg", imageAlt: "Termocupla y sonda RTD, sin marcas" },
];

const HERO = "/sensores/sensores-inductivos.webp";
const HERO_ALT = "Sensores inductivos de proximidad industriales en varios tamaños";

const solucion = getSolucion("sensores");
const title = "Sensores industriales en Santo Domingo · Dynatech";
const description = solucion.metaDescription;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  twitter: { card: "summary_large_image", title, description, images: [HERO] },
  alternates: alternatesFor("/sensores"),
  openGraph: { title, description, url: "/sensores", images: [{ url: HERO, alt: HERO_ALT }] },
};

export default function SensoresPage() {
  return (
    <SolucionPage
      solucion={solucion}
      schemaName={title}
      heroImage={{ src: HERO, alt: HERO_ALT, fit: "cover" }}
      headline="Sensores industriales en Santo Domingo"
      lead={<p>Inductivos, capacitivos y fotoeléctricos, finales de carrera y de proximidad, para plantas en República Dominicana. Cotiza enviando el código o una foto de la etiqueta por WhatsApp o <a href="/correo" className="font-semibold text-signal underline decoration-signal underline-offset-4">correo</a>.</p>}
      destacado={
        <>
          <Band tone="white" id="sensores-comunes" labelledBy="sensores-comunes-titulo">
            <SectionHead kicker="Los más comunes" id="sensores-comunes-titulo" title="Sensores industriales" intro="Inductivos, capacitivos, fotoeléctricos, finales de carrera y de proximidad. El modelo se confirma con el código o la foto de la etiqueta." />
            <OfferGrid columns={3} items={COMUNES.map((s) => ({ ...s, quote: quoteHref(s.title, "Sensores") }))} />
          </Band>
          <Band tone="light" labelledBy="fotoelectricos-lineas-titulo">
            <SectionHead kicker="Líneas de producción" id="fotoelectricos-lineas-titulo" title="Fotoeléctricos para líneas de producción" intro="Difusos, de barrera y retrorreflectivos, para detectar presencia en la línea. El modelo se confirma con el código o la foto de la etiqueta." />
          </Band>
          <LineSupply id="sensores-suministro" entrega={ENTREGA_LINEA} items={[
            { label: "Sensores inductivos", text: "De M8 a M30, PNP o NPN, NO/NC, con cable o conector M12.", href: "/sensores#inductivos" },
            { label: "Sensores capacitivos", text: "Detectan materiales metálicos y no metálicos.", href: "/sensores#capacitivos" },
            { label: "Sensores fotoeléctricos y fotoceldas", text: "Difusos, de barrera, retrorreflectivos y de fibra óptica.", href: "/sensores#fotoelectricos" },
            { label: "Finales de carrera", text: "Palanca de rodillo para el recorrido de la máquina.", href: "/sensores#sensores-comunes" },
            { label: "Ultrasónicos", text: "Cara con transductor, para detectar distancia sin contacto.", href: "/sensores#sensores-comunes" },
            { label: "Sensores magnéticos", text: "De ranura, para la posición del pistón en cilindros.", href: "/sensores#magneticos" },
            { label: "Sensores de presión", text: "Switches y transmisores para supervisar la presión.", href: "/sensores#presion" },
            { label: "Sensores de temperatura", text: "Termocuplas tipo J y K, y sondas RTD PT100.", href: "/resistencias-electricas#termocuplas" },
            { label: "Amplificadores y accesorios", text: "Módulos, conectores, cables y soportes.", href: "/sensores#accesorios" },
            { label: "Marcas comunes", text: "Omron, Sick, Autonics, Banner y Pepperl+Fuchs. Suministramos productos originales por código.", href: "/sensores#sensores-suministro", linkText: "Ver marcas" },
          ]} />
        </>
      }
      faqItems={[
        { q: "¿Dónde comprar sensores industriales en Santo Domingo?", a: "En Dynatech Ingeniería SRL. Sensores inductivos, capacitivos y fotoeléctricos, finales de carrera y de proximidad, más presión. Cotiza con el código o una foto de la etiqueta por WhatsApp o correo." },
        { q: "¿Dónde compro sensores inductivos y fotoeléctricos en Santo Domingo?", a: "Puedes comprar sensores inductivos y fotoeléctricos en Santo Domingo en Dynatech Ingeniería SRL. Los fotoeléctricos para líneas de producción incluyen difusos, de barrera y retrorreflectivos." },
        { q: "¿Qué sensores suministran?", a: "Inductivos de M8 a M30, PNP o NPN, NO/NC y conector M12; capacitivos; fotoeléctricos difusos, de barrera, retrorreflectivos y de fibra óptica; finales de carrera; ultrasónicos; magnéticos para cilindro; switches y transmisores de presión; termocuplas J y K y RTD PT100." },
        { q: "¿Instalan o programan?", a: "No. En sensores solo suministramos. Sin instalación, programación, mantenimiento ni puesta en marcha." },
        { q: "¿Cuánto tarda la entrega?", a: ENTREGA_LINEA },
        ENVIO_FAQ,
        { q: "¿Atienden zonas francas?", a: "Sí. Empresas privadas y zonas francas en el país." },
      ]}
    />
  );
}
