import type { Metadata } from "next";
import { SolucionPage } from "@/components/soluciones/SolucionPage";
import { LineSupply } from "@/components/soluciones/LineSupply";
import { ENTREGA_LINEA, ENVIO_FAQ } from "@/lib/entrega";
import { alternatesFor } from "@/lib/i18n/paths";
import { getSolucion } from "@/lib/soluciones";

const solucion = getSolucion("resistencias-electricas");
const title = "Resistencias eléctricas industriales en Santo Domingo";
const description = solucion.metaDescription;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  twitter: { card: "summary_large_image", title, description, images: [solucion.image] },
  alternates: alternatesFor("/resistencias-electricas"),
  openGraph: { title, description, url: "/resistencias-electricas", images: [solucion.image] },
};

export default function ResistenciasElectricasPage() {
  return (
    <SolucionPage
      solucion={solucion}
      schemaName={title}
      headline={title}
      lead={<p>Cartucho, bandas de calor y tubulares, termocuplas J y K y sondas RTD PT100. La fabricación a la medida se consigue o se manda a fabricar. Cotiza por WhatsApp o <a href="/correo" className="font-semibold text-signal underline decoration-signal underline-offset-4">correo</a>.</p>}
      destacado={<LineSupply id="resistencias-suministro" entrega={ENTREGA_LINEA} items={[
        { label: "Resistencias de cartucho", text: "Para calentamiento de cilindros en máquinas de inyección de plástico.", href: "/resistencias-electricas#cartucho" },
        { label: "Resistencias de banda", text: "También se buscan como bandas de calor. Bajo cotización.", href: "/resistencias-electricas#resistencias-suministro", linkText: "Ver en esta página" },
        { label: "Resistencias tubulares", text: "Bajo cotización.", href: "/resistencias-electricas#resistencias-suministro", linkText: "Ver en esta página" },
        { label: "Termocuplas", text: "Tipo J y K, lisas y con conexión roscada, con sus conectores.", href: "/resistencias-electricas#termocuplas" },
        { label: "Sondas RTD", text: "PT100, para medir temperatura en equipos y procesos.", href: "/resistencias-electricas#rtd" },
        { label: "Alambre de resistencia", text: "Alambre de resistencia y resistencias planas.", href: "/resistencias-electricas#alambre" },
        { label: "A la medida", text: "Se consiguen o se mandan a fabricar. Envíanos voltaje, potencia, medidas o una muestra.", href: "/resistencias-electricas#a-la-medida" },
      ]} />}
      faqItems={[
        { q: "¿Hacen fabricación de resistencias industriales?", a: "A la medida se consiguen o se mandan a fabricar. Envíanos voltaje, potencia, medidas o una muestra. También cartucho, bandas de calor y tubulares." },
        { q: "¿Qué son las bandas de calor?", a: "Son las resistencias de banda. Las cotizamos junto con las de cartucho y las tubulares." },
        { q: "¿Y si la resistencia es a la medida?", a: "Se consiguen o se mandan a fabricar. Envíanos voltaje, potencia, medidas o una muestra y te cotizamos." },
        { q: "¿Suministran termocuplas y RTD?", a: "Sí. Termocuplas tipo J y K, y sondas RTD PT100, bajo cotización." },
        { q: "¿Cuánto tarda la entrega?", a: ENTREGA_LINEA },
        ENVIO_FAQ,
        { q: "¿Atienden zonas francas?", a: "Sí. Empresas privadas y zonas francas en el país." },
      ]}
    />
  );
}
