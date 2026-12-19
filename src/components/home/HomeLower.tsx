import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Factory, Mail, Truck } from "lucide-react";
import { CONTACT, emailHref } from "@/lib/constants";
import { LINE_PAGE_LINKS } from "@/lib/line-links";
import { whatsappGeneral, whatsappService } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { HomeFaq } from "@/components/home/HomeFaq";
import type { Faq } from "@/components/page/FaqBlock";

const TALLER = [
  {
    step: "01",
    title: "Fabricación",
    text: "A la medida, incluso cuando el original ya no se consigue.",
    href: "/cilindros-neumaticos",
    link: "Ver fabricación",
    image: "/cilindros/cilindro-fabricado-taller.webp",
    alt: "Cilindro neumático fabricado en el taller de Dynatech",
    fit: "contain" as const,
  },
  {
    step: "02",
    title: "Reparación",
    text: "Desarme y cambio de las piezas dañadas.",
    href: "/servicios#reparacion",
    link: "Ver reparación",
    image: "/cilindros/cilindro-desgastado-taller.webp",
    alt: "Cilindro neumático desgastado recibido en el taller de Dynatech",
    fit: "contain" as const,
  },
  {
    step: "03",
    title: "Reconstrucción",
    text: "Desarme, reemplazo de componentes y ensamblaje.",
    href: "/servicios#reconstruccion",
    link: "Ver reconstrucción",
    image: "/taller/cilindros-fabricados-en-taller.webp",
    alt: "Cilindros neumáticos fabricados en el taller de Dynatech junto al cilindro original que sirvió de muestra",
    fit: "cover" as const,
  },
] as const;

const HORARIO_CORTO = "Lun–Vie 8:00 AM–4:00 PM · Sáb 8:00 AM–12:00 PM";

export function HomeLower({
  faqs,
  repairLink,
  cylinderQuoteHref,
  correo,
  primaryCylinderLabel,
  envioPais,
  entregaLinea,
}: {
  faqs: Faq[];
  repairLink: ReactNode;
  cylinderQuoteHref: string;
  correo: ReactNode;
  primaryCylinderLabel: string;
  envioPais: string;
  entregaLinea: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="home-lower">
      <section className="hl-sec" aria-labelledby="taller-cilindros">
        <div className="container-max">
          <div className="hl-head" data-hc-reveal="">
            <p className="hc-kicker"><i aria-hidden="true" />Taller propio</p>
            <div className="hl-head-row">
              <h2 id="taller-cilindros">Cilindros neumáticos</h2>
              <p>
                Fabricación a la medida, bajo plano o muestra, en milímetros o pulgadas. La {repairLink} y la reconstrucción se hacen en el taller de Santo Domingo. Los hidráulicos van en el mismo taller, como complemento.
              </p>
            </div>
            <p className="hl-inline-link">
              <Link href="/cilindros-neumaticos">
                {primaryCylinderLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>

          <ul className="hl-svc">
            {TALLER.map((card) => (
              <li key={card.href} data-hc-reveal="">
                <Link href={card.href} className="hl-svc-card">
                  <span className={`hl-svc-img is-${card.fit}`}>
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className={card.fit === "contain" ? "object-contain p-6" : "object-cover"}
                    />
                    <span className="hl-step">{card.step}</span>
                  </span>
                  <span className="hl-svc-body">
                    <span className="hl-svc-title">{card.title}</span>
                    <span className="hl-svc-text">{card.text}</span>
                    <span className="hl-svc-go">
                      {card.link}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="hl-ctas" data-fab-hide="">
            <a href={cylinderQuoteHref} target="_blank" rel="noopener" className="hc-btn hc-btn-red">
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Cotizar por WhatsApp
              <span className="sr-only">: cilindros neumáticos</span>
            </a>
            {correo}
          </div>

          <ul className="hl-notes">
            <li>Envía una foto y la placa</li>
            <li>Empresas privadas y zonas francas</li>
            <li>{envioPais}</li>
          </ul>
          <p className="hl-deliv">{entregaLinea}</p>
          <p className="hl-inline-link">
            <Link href="/sellos-y-componentes">
              Sellos y vástagos a medida
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <section className="hl-sec is-tint" aria-label="Cilindros hidráulicos y mecanizado">
        <div className="container-max">
          <div className="hl-head" data-hc-reveal="">
            <p className="hc-kicker"><i aria-hidden="true" />Complemento</p>
            <h2>Cilindros hidráulicos y mecanizado</h2>
            <p className="hl-lead">Reparación y fabricación en el mismo taller. Plano, foto o muestra.</p>
          </div>
          <div className="hl-split">
            <article className="hl-split-card" data-hc-reveal="">
              <span className="hl-split-img">
                <Image
                  src="/taller/cilindro-hidraulico-fabricado.webp"
                  alt="Cilindro hidráulico fabricado en el torno del taller de Dynatech"
                  fill
                  sizes="(max-width: 899px) 100vw, 280px"
                  className="object-cover"
                  style={{ objectPosition: "50% 40%" }}
                />
              </span>
              <div className="hl-split-body">
                <p className="hl-mini">Complemento</p>
                <h3>Cilindros hidráulicos</h3>
                <p>Reparación y fabricación. Plano, foto o muestra.</p>
                <div className="hl-split-links">
                  <a href={whatsappService("hidraulico")} target="_blank" rel="noopener" className="hl-text-link">
                    Cotizar por WhatsApp
                    <span className="sr-only">: cilindro hidráulico</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link href="/cilindros-hidraulicos" className="hl-text-link">
                    Ver cilindros hidráulicos
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            <article className="hl-split-card" data-hc-reveal="">
              <span className="hl-split-img">
                <Image
                  src="/taller/torno-eje-fresadora.jpg"
                  alt="Fabricación de un eje en el torno del taller de Dynatech; al fondo, la fresadora"
                  fill
                  sizes="(max-width: 899px) 100vw, 280px"
                  className="object-cover"
                  style={{ objectPosition: "50% 45%" }}
                />
              </span>
              <div className="hl-split-body">
                <p className="hl-mini">Complemento</p>
                <h3>Taller industrial</h3>
                <ul>
                  <li><b>Torno</b> · ejes, bujes, pasadores</li>
                  <li><b>Fresadora</b> · placas, soportes, bridas</li>
                </ul>
                <div className="hl-split-links">
                  <a href={whatsappService("mecanizado")} target="_blank" rel="noopener" className="hl-text-link">
                    Cotizar por WhatsApp
                    <span className="sr-only">: mecanizado</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link href="/mecanizado" className="hl-text-link">
                    Ver taller industrial
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="hl-sec" aria-labelledby="zonas-francas">
        <div className="container-max">
          <div className="hl-zf" data-hc-reveal="">
            <div className="hl-zf-copy">
              <p className="hc-kicker"><i aria-hidden="true" />Zonas francas</p>
              <h2 id="zonas-francas">Suministro para zonas francas</h2>
              <p>
                Suministramos a empresas de zonas francas en todo el país. Facturamos bajo el régimen de zonas francas. La exención de ITBIS aplica según la condición de zona franca del cliente.
              </p>
            </div>
            <ul className="hl-zf-points">
              <li>
                <span className="hl-zf-ico" aria-hidden="true"><Building2 className="h-5 w-5" /></span>
                <div>
                  <b>Facturación bajo régimen de zonas francas</b>
                  <span>Exención de ITBIS según la condición del cliente</span>
                </div>
              </li>
              <li>
                <span className="hl-zf-ico" aria-hidden="true"><Factory className="h-5 w-5" /></span>
                <div>
                  <b>Atención a plantas industriales</b>
                  <span>Empresas privadas y zonas francas</span>
                </div>
              </li>
              <li>
                <span className="hl-zf-ico" aria-hidden="true"><Truck className="h-5 w-5" /></span>
                <div>
                  <b>{envioPais}</b>
                  <span>Coordinamos el envío por WhatsApp o correo</span>
                </div>
              </li>
            </ul>
            <nav className="hl-pills" id="todas-las-lineas" aria-label="Líneas de suministro y taller">
              <ul>
                {LINE_PAGE_LINKS.map((line) => (
                  <li key={line.href}>
                    <Link href={line.href}>{line.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      <section className="hl-sec is-tint" id="preguntas" aria-labelledby="preguntas-titulo">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div className="container-max hl-faq">
          <div className="hl-head" data-hc-reveal="">
            <p className="hc-kicker"><i aria-hidden="true" />Preguntas frecuentes</p>
            <h2 id="preguntas-titulo">Antes de escribir</h2>
            <p className="hl-lead">Lo esencial para cotizar: qué enviar, cilindros, zonas francas, plazos y mecanizado.</p>
          </div>
          <div data-hc-reveal="">
            <HomeFaq items={faqs} />
          </div>
        </div>
      </section>

      <section className="hl-close-wrap" aria-labelledby="cierre-cotizar">
        <div className="container-max">
          <div className="hl-close" data-hc-reveal="">
            <span className="hl-close-bar" aria-hidden="true" />
            <div className="hl-close-copy">
              <p className="hl-close-kicker">Cotiza ahora</p>
              <h2 id="cierre-cotizar">¿Listo para cotizar? Envíanos la foto de la placa o tu lista</h2>
              <p>Te respondemos por WhatsApp o correo. {HORARIO_CORTO}.</p>
            </div>
            <div className="hl-close-actions" data-fab-hide="">
              <a href={whatsappGeneral()} target="_blank" rel="noopener" className="hl-close-wa">
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp {CONTACT.phone}
              </a>
              <a href={emailHref()} className="hl-close-mail">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
