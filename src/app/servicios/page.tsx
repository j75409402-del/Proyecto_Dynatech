import { ServiceAvailabilityNotice } from "@/components/page/ServiceAvailabilityNotice";
import type { Metadata } from "next";
import { commercialMetadata } from "@/lib/seo";
import { Reveal } from "@/components/motion/Reveal";
import { AccordionItem } from "@/components/ui/Accordion";
import { QuoteCTA } from "@/components/cta/QuoteCTA";
import { PageHero } from "@/components/page/PageHero";
import { shortHours } from "@/components/page/TrustStrip";
import { Band, SectionHead, OfferGrid, QuoteChecklist, RelatedGrid, Steps } from "@/components/page/Blocks";
import { CONTACT, SITE, emailHref } from "@/lib/constants";
import Link from "next/link";
import { ArrowUpRight, Cog, Droplets } from "lucide-react";
import { SERVICIOS } from "@/lib/servicios";
import { whatsappService } from "@/lib/whatsapp";

const TITLE = "Reparar cilindros neumáticos. Cotiza";
const DESCRIPTION =
  "Reparamos y reconstruimos cilindros neumáticos en Santo Domingo: cambio de sellos y vástagos. Cotiza por WhatsApp o correo. Plazo en la cotización.";
const MAIL = emailHref({ item: "Reparación de cilindro neumático" });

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
  alternates: { canonical: "/servicios" },
};

/** Oct-2026: se retiraron, pendientes de confirmación del dueño, las respuestas sobre formas de
 * pago (transferencia), envíos nacionales y compatibilidad «sin importar el fabricante». */
const FAQS = [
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
    a: "Desarme completo del cilindro, reemplazo de sellos por repuesto de calidad, limpieza y prueba de funcionamiento antes de la entrega.",
  },
  {
    q: "¿Qué enviar para cotizar una reparación?",
    a: "Fotos del cilindro y de la placa, la falla, las medidas si las tienes (diámetro y carrera), la cantidad y el lugar de entrega. Si la placa trae marca, modelo o código, inclúyelos. El precio, el plazo y las condiciones van en la cotización, por WhatsApp o por correo.",
  },
  {
    q: "¿Reparan cilindros de plantas de zona franca?",
    a: "Sí. Atendemos empresas y plantas de zona franca en República Dominicana. La cotización va por escrito, por WhatsApp o por correo, y la entrega se confirma en esa cotización.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Fabricación, reparación y reconstrucción de cilindros neumáticos",
  provider: { "@id": `${SITE.url}/#business` },
  areaServed: "República Dominicana",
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
  { title: "Ensamblaje y prueba", text: "Ensamblamos y probamos el funcionamiento antes de entregar." },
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
        kicker="Taller · Santo Domingo"
        title="Reparación de cilindros neumáticos"
        lead={<p>Reparamos y reconstruimos: cambio de sellos, vástagos y componentes, con prueba antes de entregar. Cotiza hoy por WhatsApp o por correo. El precio y el plazo van en la cotización.</p>}
        quoteHref={whatsappService("neumatico-reparar")}
        mailHref={MAIL}
        secondary={{ href: "#proceso", label: "El proceso" }}
        note={<>Si está parado, envía la foto. El plazo lo confirma la cotización. <Link href="/cilindros-hidraulicos" className="underline underline-offset-4">Hidráulicos</Link></>}
        image={{ src: "/cilindros/taller-portada-v2.webp", alt: "Imagen de referencia: técnico revisando un cilindro neumático en el banco" }}
        caption={{ text: "Reparación · Reconstrucción · Sellos" }}
        trust="cilindros"
      />

      <Band tone="white" id="proceso" labelledBy="proceso-titulo">
        <SectionHead kicker="Proceso" id="proceso-titulo" title="Hasta la prueba" intro="El alcance se confirma al revisar el cilindro." />
        <Steps items={PROCESO} />
      </Band>

      <Band tone="light" labelledBy="servicios-titulo">
        <SectionHead kicker="Oferta" id="servicios-titulo" title="Reparación y sellos" />
        <OfferGrid
          items={reparacion.map((s) => ({ id: s.id, title: s.title, desc: s.desc, icon: s.icon, ...REPARACION_MEDIA[s.id], quote: whatsappService("neumatico-reparar", s.title) }))}
        />
        <Reveal className="fab-aside">
          <div>
            <p className="section-kicker">¿Necesitas uno nuevo?</p>
            <p className="fab-aside-text">Si te conviene uno nuevo, lo fabricamos a la medida, bajo plano o muestra.</p>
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

      <Band tone="white" labelledBy="zf-plantas">
        <SectionHead
          kicker="Plantas"
          id="zf-plantas"
          title="Para plantas de zona franca"
          intro="Reparamos cilindros para empresas y plantas de zona franca en República Dominicana. La cotización va por escrito, por WhatsApp o por correo. La entrega se confirma en la cotización."
        />
      </Band>

      <QuoteChecklist
        kicker="03 · Para cotizar"
        title="Qué enviar para cotizar una reparación"
        intro="Con fotos del cilindro y su placa podemos empezar. Envía lo que tengas por WhatsApp o por correo:"
        items={[
          { title: "Fotos del cilindro completo y de su placa" },
          { title: "Qué falla", text: "Fuga de aire, vástago rayado o doblado, golpe, no avanza o no retrocede." },
          { title: "Diámetro x carrera", text: "En mm o pulgadas, si los conoces." },
          { title: "Marca, modelo o código", text: "Si la placa es legible." },
          { title: "Cantidad y lugar de entrega" },
        ]}
        quoteHref={whatsappService("neumatico-reparar")}
        note={<>También por <a href={MAIL} className="text-white underline underline-offset-4">correo</a> ({CONTACT.email}). Atención por WhatsApp: {shortHours()}.</>}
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
          { href: "/cilindros-hidraulicos", title: "Cilindros hidráulicos", desc: "Fabricación y reparación de cilindros hidráulicos.", icon: Droplets, label: "Ver cilindros hidráulicos" },
          { href: "/mecanizado", title: "Mecanizado", desc: "Piezas bajo plano o muestra.", icon: Cog, label: "Ver mecanizado" },
        ]}
      />

      <QuoteCTA
        eyebrow="Reparación · Reconstrucción · Cambio de sellos"
        title="¿Tu cilindro tiene fugas o dejó de funcionar?"
        text="Envía fotos del cilindro y su placa por WhatsApp o por correo. El alcance, el plazo y las condiciones van en la cotización."
        whatsappHref={whatsappService("neumatico-reparar")}
        mailHref={MAIL}
      />
    </div>
  );
}
