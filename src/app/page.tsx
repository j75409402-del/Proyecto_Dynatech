import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqBlock, type Faq } from "@/components/page/FaqBlock";
import { CategoryCarousel } from "@/components/home/CategoryCarousel";
import { ENTREGA_LINEA, ENVIO_FAQ, ENVIO_PAIS } from "@/lib/entrega";
import { alternatesFor } from "@/lib/i18n/paths";
import { CONTACT } from "@/lib/constants";
import { LINE_PAGE_LINKS, PRIMARY_LINES } from "@/lib/line-links";
import { whatsappCylinderService, whatsappGeneral, whatsappService } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Reveal } from "@/components/motion/Reveal";
import { CorreoButton } from "@/components/taller/CorreoButton";
import { TaHead, TaLink, TaProductCard, TaSteps } from "@/components/taller/TallerA";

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

/** Solo hechos ya publicados en el sitio o confirmados por el Capitán (WEB-020). */
const FAQS: Faq[] = [
  { q: "¿Qué envío?", a: "Foto, código, plano o muestra." },
  { q: "¿Sin referencia?", a: "Sí. Foto de la pieza y de su placa." },
  { q: "¿Cómo cotizo?", a: "Por WhatsApp, con el mensaje listo." },
  { q: "¿Cilindros?", a: "Neumáticos e hidráulicos. Fabricamos y reparamos." },
  { q: "¿Mecanizado?", a: "Taller industrial: torno y fresadora. Plano o muestra." },
  { q: "¿Zonas francas?", a: "Sí. Empresas privadas y zonas francas en el país." },
  { q: "¿Qué suministran?", a: "Cilindros neumáticos, válvulas, unidades FRL, conexiones y mangueras; control eléctrico, sensores, instrumentación y resistencias. También fabricamos y reparamos cilindros, y mecanizamos en torno y fresadora." },
  { q: "¿Cuánto tarda la entrega?", a: ENTREGA_LINEA },
  ENVIO_FAQ,
  { q: "¿Suministran a zonas francas?", a: "Sí. Suministramos a empresas de zonas francas en todo el país y facturamos bajo el régimen de zonas francas. La exención de ITBIS aplica según la condición de zona franca del cliente." },
  { q: "¿Instalan o programan?", a: "No. En esas líneas solo suministramos." },
  { q: "¿Dónde y cuándo?", a: `${CONTACT.address}. ${CONTACT.hours.replace(/ · /g, " ")}.` },
];

/** Taller primero: fabricación, reparación y reconstrucción. Fotos reales del taller, salvo el banco de la reconstrucción. */
const TALLER = [
  { title: "Fabricación", text: "A la medida, incluso cuando el original ya no se consigue.", href: "/cilindros-neumaticos", link: "Ver fabricación", image: "/cilindros/cilindro-fabricado-taller.webp", alt: "Cilindro neumático fabricado en el taller de Dynatech", fit: "object-contain py-5" },
  { title: "Reparación", text: "Desarme y cambio de las piezas dañadas.", href: "/servicios#reparacion", link: "Ver reparación", image: "/cilindros/cilindro-desgastado-taller.webp", alt: "Cilindro neumático desgastado recibido en el taller de Dynatech", fit: "object-contain py-5" },
  { title: "Reconstrucción", text: "Desarme, reemplazo de componentes y ensamblaje.", href: "/servicios#reconstruccion", link: "Ver reconstrucción", image: "/taller/cilindros-fabricados-en-taller.webp", alt: "Cilindros neumáticos fabricados en el taller de Dynatech junto al cilindro original que sirvió de muestra", fit: "object-cover" },
] as const;

const LINEAS = [
  { href: "/sensores", title: "Sensores", text: "Inductivos, fotoeléctricos y de presión.", image: "/products/linea-sensores-recorte.webp", alt: "Imagen de referencia: sensores inductivos" },
  { href: "/control-electrico", title: "Control eléctrico", text: "Contactores, relés y protecciones.", image: "/products/linea-contactor-recorte.webp", alt: "Imagen de referencia: contactor" },
  { href: "/resistencias-electricas", title: "Resistencias eléctricas", text: "Cartucho, termocuplas y RTD.", image: "/products/linea-resistencias-recorte.webp", alt: "Imagen de referencia: resistencias de cartucho" },
  { href: "/neumatica", title: "Neumática", text: "Válvulas, FRL, conexiones y mangueras.", image: "/products/linea-valvulas-recorte.webp", alt: "Imagen de referencia: válvulas neumáticas" },
  { href: "/instrumentacion", title: "Instrumentación", text: "Presión y temperatura.", image: "/products/linea-instrumentacion-recorte.webp", alt: "Imagen de referencia: manómetro y sonda de temperatura" },
] as const;

const PASOS = [
  { title: "Envías el dato", text: "Foto, código, plano o muestra." },
  { title: "Recibes la cotización", text: "Precio, plazo y condiciones." },
  { title: "Confirmas", text: "Orden, entrega y facturación." },
];

export default function HomePage() {
  return (
    <div className="taller-a">
      <nav className="home-lines" aria-label="Líneas principales">
        <div className="container-max">
          <ol>
            {PRIMARY_LINES.map((line) => (
              <li key={line.href}><Link href={line.href}>{line.label}</Link></li>
            ))}
          </ol>
        </div>
      </nav>
      <CategoryCarousel />

      <section className="ta-sec" aria-labelledby="taller-cilindros">
        <div className="container-max">
          <TaHead kicker="Taller" id="taller-cilindros" title="Cilindros neumáticos" aside={<p>Fabricación a la medida, bajo plano o muestra, en milímetros o pulgadas. La <Link href="/servicios">reparación de cilindros neumáticos</Link> y la reconstrucción se hacen en el taller de Santo Domingo. Los hidráulicos van en el mismo taller, como complemento.</p>} />
          <p className="home-sellos"><TaLink href="/cilindros-neumaticos">{PRIMARY_LINES[0].label}</TaLink></p>
          <ul className="ta-svc">
            {TALLER.map((c) => (
              <li key={c.href} className="ta-card">
                <Link href={c.href}>
                  <span className="ta-card-img"><Image src={c.image} alt={c.alt} fill sizes="(max-width: 767px) 120px, 33vw" className={c.fit} /></span>
                  <span className="ta-card-body">
                    <span className="ta-card-title">{c.title}</span>
                    <span className="ta-card-text">{c.text}</span>
                    <span className="ta-link">{c.link} <span aria-hidden="true">→</span></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="ta-ctas" data-fab-hide="">
            <a href={whatsappCylinderService()} target="_blank" rel="noopener" className="ta-btn-red">
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Cotizar por WhatsApp
              <span className="sr-only">: cilindros neumáticos</span>
            </a>
            <CorreoButton item="Cilindro neumático" />
          </div>
          <ul className="ta-notes">
            <li>Envía una foto y la placa</li>
            <li>Empresas privadas y zonas francas</li>
            <li>{ENVIO_PAIS}</li>
          </ul>
          <p className="home-sellos">
            <TaLink href="/sellos-y-componentes">Sellos y vástagos a medida</TaLink>
          </p>
        </div>
      </section>

      <section className="ta-sec is-tint" aria-labelledby="suministro-industrial">
        <div className="container-max">
          <TaHead kicker="Suministro industrial" id="suministro-industrial" title="Lo que tu planta necesita" />
          <ul className="ta-prod">
            {LINEAS.map((l) => <TaProductCard key={l.href} {...l} />)}
          </ul>
          <p className="ta-deliv">{ENTREGA_LINEA}</p>
        </div>
      </section>

      <section className="ta-sec" aria-label="Cilindros hidráulicos y mecanizado">
        <div className="container-max ta-comp">
          <Reveal className="ta-cx">
            <span className="ta-cx-img"><Image src="/taller/cilindro-hidraulico-fabricado.webp" alt="Cilindro hidráulico fabricado en el torno del taller de Dynatech" fill sizes="(max-width: 767px) 100vw, 240px" className="object-cover" style={{ objectPosition: "50% 40%" }} /></span>
            <div className="ta-cx-body">
              <p className="ta-eyebrow">Complemento</p>
              <h2>Cilindros hidráulicos</h2>
              <p>Reparación y fabricación. Plano, foto o muestra.</p>
              <div className="ta-cx-links">
                <a href={whatsappService("hidraulico")} target="_blank" rel="noopener" className="ta-link">Cotizar por WhatsApp<span className="sr-only">: cilindro hidráulico</span> <span aria-hidden="true">→</span></a>
                <TaLink href="/cilindros-hidraulicos">Ver cilindros hidráulicos</TaLink>
              </div>
            </div>
          </Reveal>
          <Reveal className="ta-cx" delay={0.06}>
            <span className="ta-cx-img"><Image src="/taller/torno-eje-fresadora.jpg" alt="Fabricación de un eje en el torno del taller de Dynatech; al fondo, la fresadora" fill sizes="(max-width: 767px) 100vw, 240px" className="object-cover" style={{ objectPosition: "50% 45%" }} /></span>
            <div className="ta-cx-body">
              <p className="ta-eyebrow">Complemento</p>
              <h2>Taller industrial</h2>
              <ul>
                <li><b>Torno</b> · ejes, bujes, pasadores</li>
                <li><b>Fresadora</b> · placas, soportes, bridas</li>
              </ul>
              <div className="ta-cx-links">
                <a href={whatsappService("mecanizado")} target="_blank" rel="noopener" className="ta-link">Cotizar por WhatsApp<span className="sr-only">: mecanizado</span> <span aria-hidden="true">→</span></a>
                <TaLink href="/mecanizado">Ver taller industrial</TaLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ta-sec is-tint ta-zf" aria-labelledby="zonas-francas">
        <div className="container-max">
          <p className="ta-eyebrow">Zonas francas</p>
          <h2 id="zonas-francas" className="ta-h2">Suministro para zonas francas</h2>
          <p className="ta-zf-text">Suministramos a empresas de zonas francas en todo el país. Facturamos bajo el régimen de zonas francas. La exención de ITBIS aplica según la condición de zona franca del cliente.</p>
          <nav className="ta-index" aria-label="Líneas de suministro y taller">
            <ul>{LINE_PAGE_LINKS.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </nav>
        </div>
      </section>

      <FaqBlock items={FAQS} kicker="Preguntas" title="Antes de escribir" tone="white" />

      <TaSteps id="como-cotizar" steps={PASOS} whatsappHref={whatsappGeneral()} />
    </div>
  );
}
