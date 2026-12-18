import { ServiceAvailabilityNotice } from "@/components/page/ServiceAvailabilityNotice";
import type { Metadata } from "next";
import { alternatesFor } from "@/lib/i18n/paths";
import { AREA_SERVED_RD, commercialMetadata } from "@/lib/seo";
import { ENVIO_FAQ } from "@/lib/entrega";
import { Reveal } from "@/components/motion/Reveal";
import { AccordionItem } from "@/components/ui/Accordion";
import { QuoteCTA } from "@/components/cta/QuoteCTA";
import { PageHero } from "@/components/page/PageHero";
import { shortHours } from "@/components/page/TrustStrip";
import { Band, SectionHead, OfferGrid, QuoteChecklist, RelatedGrid, Steps } from "@/components/page/Blocks";
import { SITE } from "@/lib/constants";
import Link from "next/link";
import { ArrowUpRight, Cog } from "lucide-react";
import { SERVICIOS } from "@/lib/servicios";
import { whatsappService } from "@/lib/whatsapp";

const TITLE = "Reparación y reconstrucción de cilindros neumáticos en Santo Domingo";
const DESCRIPTION = "Reparación y reconstrucción de cilindros neumáticos en Santo Domingo: cambio de sellos, vástagos y componentes. Cotiza con foto o código por WhatsApp o correo.";

/**
 * /servicios = REPARACIÓN y reconstrucción de cilindros neumáticos (mapa de intención WEB-010).
 * La fabricación a la medida vive en /cilindros-neumaticos: aquí solo se enlaza.
 * Se conservan las anclas #fabricacion, #reparacion, #reconstruccion, #bajo-muestra-o-plano,
 * #cambio-de-sellos, #personalizados y #preguntas-frecuentes (destino de /faq).
 */
export const metadata: Metadata = {
  ...commercialMetadata(TITLE, DESCRIPTION, "/servicios"),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "reparación de cilindros neumáticos",
    "reconstrucción de cilindros neumáticos",
    "cambio de sellos",
    "cilindros neumáticos en República Dominicana",
  ],
  alternates: alternatesFor("/servicios"),
};

/** Oct-2026: se retiraron, pendientes de confirmación del dueño, las respuestas sobre formas de
 * pago (transferencia) y compatibilidad «sin importar el fabricante».
 * Envíos a todo el país: confirmados por el dueño el 3-dic-2026. */
const FAQS = [
  {
    q: "¿Dónde reparan cilindros neumáticos en Santo Domingo?",
    a: "En el taller de Dynatech Ingeniería SRL, en Santo Domingo. Reparamos y reconstruimos: cambio de sellos, vástagos y componentes. Cotiza con una foto del cilindro o el código por WhatsApp o correo.",
  },
  {
    q: "¿Cuánto tiempo toma reparar un cilindro neumático?",
    a: "Depende de la disponibilidad de repuestos y la complejidad del daño. Tras la inspección técnica te damos un tiempo estimado junto con la cotización.",
  },
  {
    q: "¿Reparan cilindros que ya no se fabrican o son muy antiguos?",
    a: "Sí. Cuando no hay repuesto original disponible, fabricamos el componente (vástago, camisa, tapa o pistón) bajo medida a partir del cilindro original o de un plano.",
  },
  {
    q: "¿Puedo mandar solo el plano sin el cilindro físico?",
    a: "Sí, hacemos fabricación bajo plano. Envíanos las especificaciones técnicas y te cotizamos la fabricación completa.",
  },
  {
    q: "¿Qué incluye el cambio de sellos?",
    a: "Desarme completo del cilindro, reemplazo de sellos por repuesto de calidad y limpieza.",
  },
  ENVIO_FAQ,
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: TITLE,
  serviceType: "Reparación y reconstrucción de cilindros neumáticos",
  provider: { "@id": `${SITE.url}/#business` },
  areaServed: AREA_SERVED_RD,
  description: DESCRIPTION,
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const REPARACION_IDS = ["reparacion", "reconstruccion", "cambio-de-sellos"];
const FABRICACION_IDS = ["fabricacion", "bajo-muestra-o-plano", "personalizados"];
const REPARACION_MEDIA: Record<string, { image: string; imageAlt: string; imageFit?: "cover" | "contain"; imageNote?: string }> = {
  reparacion: { image: "/cilindros/taller-reparando.jpg", imageAlt: "Imagen de referencia: técnico reparando un cilindro neumático", imageFit: "cover" },
  reconstruccion: { image: "/banners/cilindros-taller-wide.webp", imageAlt: "Imagen de referencia: cilindro neumático con sus componentes sobre el banco", imageFit: "cover" },
  "cambio-de-sellos": { image: "/products/kits-sello-smc.jpg", imageAlt: "Imagen de catálogo: kits de sellos de reemplazo para cilindros neumáticos", imageNote: "Imagen de catálogo" },
};

const PROCESO = [
  { title: "Fotos y datos", text: "Compartes fotos del cilindro, su placa y la falla por WhatsApp." },
  { title: "Diagnóstico", text: "Desarmamos y revisamos camisa, pistón, vástago, tapas y sellos." },
  { title: "Reemplazo", text: "Cambiamos lo dañado. Si no hay repuesto original, fabricamos el componente bajo medida." },
  { title: "Ensamblaje", text: "Ensamblamos el cilindro con las tolerancias correctas." },
];

export default function ServiciosPage() {
  const reparacion = SERVICIOS.filter((s) => REPARACION_IDS.includes(s.id));
  const fabricacion = SERVICIOS.filter((s) => FABRICACION_IDS.includes(s.id));
  return (
    <div>
      <ServiceAvailabilityNotice service={"pneumatic-cylinders"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <PageHero
        crumbs={[{ label: "Servicios" }]}
        kicker="Taller · Cilindros neumáticos"
        title={TITLE}
        lead={<p>Fugas, desgaste o golpes. Cotiza con una foto del cilindro o el código por WhatsApp o <a href="/correo" className="font-semibold text-signal underline decoration-signal underline-offset-4">correo</a>.</p>}
        quoteHref={whatsappService("neumatico-reparar")}
        secondary={{ href: "#proceso", label: "El proceso" }}
        note={<>Foto y placa. <Link href="/cilindros-hidraulicos" className="underline underline-offset-4">Hidráulicos</Link></>}
        image={{ src: "/cilindros/taller-portada-v2.webp", alt: "Imagen de referencia: técnico revisando un cilindro neumático en el banco" }}
        caption={{ text: "Reparación · Reconstrucción · Sellos" }}
        trust="cilindros"
      />

      <Band tone="white" id="proceso" labelledBy="proceso-titulo">
        <SectionHead kicker="Proceso" id="proceso-titulo" title="Así lo reparamos" intro="El alcance se confirma al revisar el cilindro." />
        <Steps items={PROCESO} />
      </Band>

      <Band tone="light" labelledBy="servicios-titulo">
        <SectionHead kicker="Oferta" id="servicios-titulo" title="Reparación y reconstrucción de cilindros neumáticos" intro="En el taller de Santo Domingo, República Dominicana." />
        <OfferGrid
          items={reparacion.map((s) => ({ id: s.id, title: s.title, desc: s.desc, icon: s.icon, ...REPARACION_MEDIA[s.id], quote: whatsappService("neumatico-reparar", s.title) }))}
        />
        <Reveal className="fab-aside">
          <div>
            <p className="section-kicker">¿Necesitas uno nuevo?</p>
            <p className="fab-aside-text">La fabricación de cilindros a la medida, bajo plano o muestra, tiene su propia página.</p>
          </div>
          <ul>
            {fabricacion.map((s) => (
              <li key={s.id} id={s.id} className="scroll-mt-28">
                <Link href="/cilindros-neumaticos" className="group">
                  <s.icon className="h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                  <span>{s.title}</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Band>

      <QuoteChecklist
        kicker="03 · Para cotizar"
        title="Qué enviar para cotizar una reparación"
        intro="Con fotos del cilindro y su placa podemos empezar. Añade lo que tengas:"
        items={[
          { title: "Fotos del cilindro completo y de su placa" },
          { title: "Qué falla", text: "Fuga de aire, vástago rayado o doblado, golpe, no avanza o no retrocede." },
          { title: "Diámetro x carrera", text: "En mm o pulgadas, si los conoces." },
          { title: "Marca, modelo o código", text: "Si la placa es legible." },
          { title: "Cantidad y ciudad de entrega" },
        ]}
        quoteHref={whatsappService("neumatico-reparar")}
        note={`Atención por WhatsApp: ${shortHours()}.`}
      />

      {/* FAQ (destino de /faq → /servicios#preguntas-frecuentes) */}
      <Band tone="white" id="preguntas-frecuentes" labelledBy="faq-titulo">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="section-kicker">05 · Preguntas frecuentes</p>
            <h2 id="faq-titulo" className="section-title">Preguntas frecuentes</h2>
          </div>
          <div className="lg:col-span-8">
            {FAQS.map((faq, i) => (
              <AccordionItem key={faq.q} question={faq.q} defaultOpen={i === 0}>
                {faq.a}
              </AccordionItem>
            ))}
          </div>
        </div>
      </Band>

      <RelatedGrid
        kicker="Relacionado"
        title="Más sobre cilindros"
        id="cilindros-relacionado"
        items={[
          { href: "/cilindros-neumaticos", title: "Cilindros neumáticos a la medida", desc: "Tipos de cilindro y fabricación bajo plano, muestra o medidas.", image: "/products/cilindros-neumaticos.jpg", label: "Ver tipos de cilindro" },
          { href: "/sellos-y-componentes", title: "Sellos y componentes", desc: "Kits de sellos, vástagos y piezas para tu cilindro.", image: "/products/kit-sello-cilindro-neumatico.jpg", label: "Ver sellos y componentes" },
          { href: "/cilindros-hidraulicos", title: "Cilindros hidráulicos", desc: "Fabricación y reparación de cilindros hidráulicos.", image: "/products/cilindro-hidraulico.webp", imageAlt: "Cilindro hidráulico de doble efecto", label: "Ver cilindros hidráulicos" },
          { href: "/mecanizado", title: "Mecanizado", desc: "Piezas bajo plano o muestra.", icon: Cog, label: "Ver mecanizado" },
        ]}
      />

      <QuoteCTA
        eyebrow="Reparación · Reconstrucción · Cambio de sellos"
        title="¿Tu cilindro tiene fugas o dejó de funcionar?"
        text="Envía fotos del cilindro y su placa por WhatsApp. Te confirmamos alcance, plazo y condiciones en la cotización."
        whatsappHref={whatsappService("neumatico-reparar")}
      />
    </div>
  );
}
