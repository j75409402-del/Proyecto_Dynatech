import type { Metadata } from "next";
import { SolucionPage } from "@/components/soluciones/SolucionPage";
import { LineSupply } from "@/components/soluciones/LineSupply";
import { ENTREGA_LINEA, ENVIO_FAQ } from "@/lib/entrega";
import { alternatesFor } from "@/lib/i18n/paths";
import { getSolucion } from "@/lib/soluciones";

const solucion = getSolucion("instrumentacion");
const title = "Instrumentación industrial en Santo Domingo · Dynatech";
const description = solucion.metaDescription;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  twitter: { card: "summary_large_image", title, description, images: [solucion.image] },
  alternates: alternatesFor("/instrumentacion"),
  openGraph: { title, description, url: "/instrumentacion", images: [solucion.image] },
};

export default function InstrumentacionPage() {
  return (
    <SolucionPage
      solucion={solucion}
      schemaName={title}
      headline="¿Buscas instrumentación industrial en Santo Domingo?"
      lead={<p>Manómetros, interruptores y transmisores de presión, termómetros y termopozos, para plantas en República Dominicana. Cotiza enviando el código o una foto de la etiqueta por WhatsApp o <a href="/correo" className="font-semibold text-signal underline decoration-signal underline-offset-4">correo</a>.</p>}
      destacado={<LineSupply id="instrumentacion-suministro" entrega={ENTREGA_LINEA} items={[
        { label: "Presión", text: "Manómetros tipo Bourdon, interruptores y transmisores de presión.", href: "/instrumentacion#presion" },
        { label: "Temperatura", text: "Termómetros, termómetros de bolsillo y termopozos.", href: "/instrumentacion#temperatura" },
        { label: "Termocuplas y RTD", text: "Termocuplas tipo J y K, y sondas RTD PT100.", href: "/resistencias-electricas#termocuplas", linkText: "Ver resistencias y termocuplas" },
        { label: "Medición y control", text: "Controladores de temperatura para tablero.", href: "/control-electrico#temporizadores" },
      ]} />}
      faqItems={[
        { q: "¿Dónde comprar instrumentación industrial en Santo Domingo?", a: "En Dynatech Ingeniería SRL, desde Santo Domingo, para toda República Dominicana. Manómetros, transmisores e interruptores de presión, termómetros y termopozos. Cotiza con código o foto por WhatsApp o correo." },
        { q: "¿Qué instrumentación suministran?", a: "Presión y temperatura: manómetros, interruptores y transmisores de presión, termómetros y termopozos. Las termocuplas tipo J y K y las sondas RTD PT100 están en resistencias eléctricas." },
        { q: "¿Tienen termocuplas J/K y RTD PT100?", a: "Sí. Están en la página de resistencias eléctricas: termocuplas tipo J y K, y sondas RTD PT100." },
        { q: "¿Calibran o instalan?", a: "No. En instrumentación solo suministramos. Sin instalación, programación, mantenimiento ni puesta en marcha." },
        { q: "¿Cuánto tarda la entrega?", a: ENTREGA_LINEA },
        ENVIO_FAQ,
        { q: "¿Atienden zonas francas?", a: "Sí. Empresas privadas y zonas francas en el país." },
      ]}
    />
  );
}
