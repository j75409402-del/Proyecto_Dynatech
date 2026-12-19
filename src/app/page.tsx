import type { Metadata } from "next";
import Link from "next/link";
import { type Faq } from "@/components/page/FaqBlock";
import { HomeCorporate } from "@/components/home/HomeCorporate";
import { HomeLower } from "@/components/home/HomeLower";
import { ENTREGA_LINEA, ENVIO_FAQ, ENVIO_PAIS } from "@/lib/entrega";
import { alternatesFor } from "@/lib/i18n/paths";
import { PRIMARY_LINES } from "@/lib/line-links";
import { whatsappCylinderService } from "@/lib/whatsapp";
import { CorreoButton } from "@/components/taller/CorreoButton";

const TITLE = "Proveedor industrial en Santo Domingo: cilindros neumáticos · Dynatech";
const DESCRIPTION =
  "Suplidor industrial en Santo Domingo. Cilindros neumáticos, válvulas, FRL y mangueras; control eléctrico, sensores, instrumentación y resistencias. Cotiza por WhatsApp.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: alternatesFor("/"),
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    images: [{
      url: "/hero/suministro-industrial.jpg",
      width: 1280,
      height: 720,
      alt: "Imagen de referencia: componentes neumáticos, control eléctrico e instrumentación",
    }],
  },
};

/** Seis preguntas de alta intención. El JSON-LD FAQPage sale de esta misma lista. */
const FAQS: Faq[] = [
  { q: "¿Qué envío para cotizar?", a: "Foto de la placa, código, plano o muestra." },
  { q: "¿Puedo cotizar sin referencia o código?", a: "Sí. Envía una foto de la pieza y de su placa." },
  { q: "¿Fabrican y reparan cilindros?", a: "Sí. Fabricamos, reparamos y reconstruimos cilindros neumáticos en el taller de Santo Domingo. También reparamos y fabricamos cilindros hidráulicos." },
  { q: "¿Suministran a zonas francas?", a: "Sí. Suministramos a empresas de zonas francas en todo el país y facturamos bajo el régimen de zonas francas. La exención de ITBIS aplica según la condición de zona franca del cliente." },
  { q: "¿Cuánto tarda la entrega y hacen envíos en República Dominicana?", a: `${ENTREGA_LINEA} ${ENVIO_FAQ.a}` },
  { q: "¿Mecanizan en torno y fresadora?", a: "Sí. El taller industrial trabaja con torno y fresadora, bajo plano o muestra." },
];

export default function HomePage() {
  return (
    <>
      <HomeCorporate />
      <HomeLower
        faqs={FAQS}
        repairLink={<Link href="/servicios">reparación de cilindros neumáticos</Link>}
        cylinderQuoteHref={whatsappCylinderService()}
        correo={<CorreoButton item="Cilindro neumático" className="hc-btn hc-btn-line" />}
        primaryCylinderLabel={PRIMARY_LINES[0].label}
        envioPais={ENVIO_PAIS}
        entregaLinea={ENTREGA_LINEA}
      />
    </>
  );
}
