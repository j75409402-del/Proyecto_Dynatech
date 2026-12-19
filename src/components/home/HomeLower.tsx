import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Factory, Mail, Truck } from "lucide-react";
import { CONTACT, emailHref } from "@/lib/constants";
import { LINE_PAGE_LINKS } from "@/lib/line-links";
import { LINE_PAGE_LINKS_EN } from "@/lib/i18n/nav-en";
import { whatsappGeneral, whatsappService } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { HomeFaq } from "@/components/home/HomeFaq";
import type { Faq } from "@/components/page/FaqBlock";

const TALLER = {
  es: [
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
  ],
  en: [
    {
      step: "01",
      title: "Fabrication",
      text: "Made to order, even when the original is no longer available.",
      href: "/en/pneumatic-cylinders",
      link: "View fabrication",
      image: "/cilindros/cilindro-fabricado-taller.webp",
      alt: "Pneumatic cylinder fabricated in the Dynatech shop",
      fit: "contain" as const,
    },
    {
      step: "02",
      title: "Repair",
      text: "Disassembly and replacement of the damaged parts.",
      href: "/en/services#reparacion",
      link: "View repair",
      image: "/cilindros/cilindro-desgastado-taller.webp",
      alt: "Worn pneumatic cylinder received at the Dynatech shop",
      fit: "contain" as const,
    },
    {
      step: "03",
      title: "Rebuild",
      text: "Disassembly, component replacement and assembly.",
      href: "/en/services#reconstruccion",
      link: "View rebuild",
      image: "/taller/cilindros-fabricados-en-taller.webp",
      alt: "Pneumatic cylinders fabricated in the Dynatech shop next to the original cylinder used as a sample",
      fit: "cover" as const,
    },
  ],
} as const;

const COPY = {
  es: {
    shopKicker: "Taller propio",
    shopTitle: "Cilindros neumáticos",
    shopLeadBefore: "Fabricación a la medida, bajo plano o muestra, en milímetros o pulgadas. La ",
    shopLeadAfter: " y la reconstrucción se hacen en el taller de Santo Domingo. Los hidráulicos van en el mismo taller, como complemento.",
    quoteWa: "Cotizar por WhatsApp",
    quoteWaCylinders: ": cilindros neumáticos",
    notePhoto: "Envía una foto y la placa",
    noteClients: "Empresas privadas y zonas francas",
    sealsHref: "/sellos-y-componentes",
    sealsLabel: "Sellos y vástagos a medida",
    complementAria: "Cilindros hidráulicos y mecanizado",
    complementKicker: "Complemento",
    complementTitle: "Cilindros hidráulicos y mecanizado",
    complementLead: "Reparación y fabricación en el mismo taller. Plano, foto o muestra.",
    hydraulicAlt: "Cilindro hidráulico fabricado en el torno del taller de Dynatech",
    hydraulicTitle: "Cilindros hidráulicos",
    hydraulicText: "Reparación y fabricación. Plano, foto o muestra.",
    hydraulicSr: ": cilindro hidráulico",
    hydraulicHref: "/cilindros-hidraulicos",
    hydraulicLink: "Ver cilindros hidráulicos",
    shopAlt: "Fabricación de un eje en el torno del taller de Dynatech; al fondo, la fresadora",
    machineTitle: "Taller industrial",
    lathe: "Torno",
    latheItems: "ejes, bujes, pasadores",
    mill: "Fresadora",
    millItems: "placas, soportes, bridas",
    machineSr: ": mecanizado",
    machineHref: "/mecanizado",
    machineLink: "Ver taller industrial",
    zonesKicker: "Zonas francas",
    zonesTitle: "Suministro para zonas francas",
    zonesText: "Suministramos a empresas de zonas francas en todo el país. Facturamos bajo el régimen de zonas francas. La exención de ITBIS aplica según la condición de zona franca del cliente.",
    zonesInvoice: "Facturación bajo régimen de zonas francas",
    zonesInvoiceText: "Exención de ITBIS según la condición del cliente",
    zonesPlants: "Atención a plantas industriales",
    zonesPlantsText: "Empresas privadas y zonas francas",
    zonesShipText: "Coordinamos el envío por WhatsApp o correo",
    pillsAria: "Líneas de suministro y taller",
    faqKicker: "Preguntas frecuentes",
    faqTitle: "Antes de escribir",
    faqLead: "Lo esencial para cotizar: qué enviar, cilindros, zonas francas, plazos y mecanizado.",
    closeKicker: "Cotiza ahora",
    closeTitle: "¿Listo para cotizar? Envíanos la foto de la placa o tu lista",
    closeLead: "Te respondemos por WhatsApp o correo.",
    hours: "Lun–Vie 8:00 AM–4:00 PM · Sáb 8:00 AM–12:00 PM",
  },
  en: {
    shopKicker: "In-house shop",
    shopTitle: "Pneumatic cylinders",
    shopLeadBefore: "Custom fabrication from a drawing or sample, in millimeters or inches. ",
    shopLeadAfter: " and rebuilds are done in the Santo Domingo shop. Hydraulic cylinders are handled in the same shop, as a complement.",
    quoteWa: "Quote on WhatsApp",
    quoteWaCylinders: ": pneumatic cylinders",
    notePhoto: "Send a photo and the nameplate",
    noteClients: "Private companies and free zones",
    sealsHref: "/en/seals-and-components",
    sealsLabel: "Custom seals and rods",
    complementAria: "Hydraulic cylinders and machining",
    complementKicker: "Complement",
    complementTitle: "Hydraulic cylinders and machining",
    complementLead: "Repair and fabrication in the same shop. Drawing, photo or sample.",
    hydraulicAlt: "Hydraulic cylinder fabricated on the lathe at the Dynatech shop",
    hydraulicTitle: "Hydraulic cylinders",
    hydraulicText: "Repair and fabrication. Drawing, photo or sample.",
    hydraulicSr: ": hydraulic cylinder",
    hydraulicHref: "/en/hydraulic-cylinders",
    hydraulicLink: "View hydraulic cylinders",
    shopAlt: "A shaft being made on the lathe at the Dynatech shop; the milling machine is in the background",
    machineTitle: "Industrial machine shop",
    lathe: "Lathe",
    latheItems: "shafts, bushings, pins",
    mill: "Milling machine",
    millItems: "plates, brackets, flanges",
    machineSr: ": machine shop",
    machineHref: "/en/industrial-machine-shop",
    machineLink: "View the machine shop",
    zonesKicker: "Free zones",
    zonesTitle: "Supply for free zones",
    zonesText: "We supply free-zone companies across the country. We invoice under the free-zone regime. The ITBIS exemption applies according to the free-zone status of the customer.",
    zonesInvoice: "Invoicing under the free-zone regime",
    zonesInvoiceText: "ITBIS exemption according to the customer's status",
    zonesPlants: "Service to industrial plants",
    zonesPlantsText: "Private companies and free zones",
    zonesShipText: "We arrange shipping on WhatsApp or by email",
    pillsAria: "Supply lines and shop",
    faqKicker: "FAQ",
    faqTitle: "Before you write",
    faqLead: "What you need to quote: what to send, cylinders, free zones, lead times and machining.",
    closeKicker: "Quote now",
    closeTitle: "Ready to quote? Send us the nameplate photo or your list",
    closeLead: "We reply on WhatsApp or by email.",
    hours: "Mon–Fri 8:00 AM–4:00 PM · Sat 8:00 AM–12:00 PM",
  },
} as const;

export function HomeLower({
  faqs,
  repairLink,
  cylinderQuoteHref,
  correo,
  primaryCylinderLabel,
  envioPais,
  entregaLinea,
  locale = "es",
}: {
  faqs: Faq[];
  repairLink: ReactNode;
  cylinderQuoteHref: string;
  correo: ReactNode;
  primaryCylinderLabel: string;
  envioPais: string;
  entregaLinea: string;
  locale?: "es" | "en";
}) {
  const t = COPY[locale];
  const cards = TALLER[locale];
  const english = locale === "en";
  const lineLinks = english ? LINE_PAGE_LINKS_EN : LINE_PAGE_LINKS;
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
            <p className="hc-kicker"><i aria-hidden="true" />{t.shopKicker}</p>
            <div className="hl-head-row">
              <h2 id="taller-cilindros">{t.shopTitle}</h2>
              <p>
                {t.shopLeadBefore}{repairLink}{t.shopLeadAfter}
              </p>
            </div>
            <p className="hl-inline-link">
              <Link href={english ? "/en/pneumatic-cylinders" : "/cilindros-neumaticos"}>
                {primaryCylinderLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </div>

          <ul className="hl-svc">
            {cards.map((card) => (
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
              {t.quoteWa}
              <span className="sr-only">{t.quoteWaCylinders}</span>
            </a>
            {correo}
          </div>

          <ul className="hl-notes">
            <li>{t.notePhoto}</li>
            <li>{t.noteClients}</li>
            <li>{envioPais}</li>
          </ul>
          <p className="hl-deliv">{entregaLinea}</p>
          <p className="hl-inline-link">
            <Link href={t.sealsHref}>
              {t.sealsLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <section className="hl-sec is-tint" aria-label={t.complementAria}>
        <div className="container-max">
          <div className="hl-head" data-hc-reveal="">
            <p className="hc-kicker"><i aria-hidden="true" />{t.complementKicker}</p>
            <h2>{t.complementTitle}</h2>
            <p className="hl-lead">{t.complementLead}</p>
          </div>
          <div className="hl-split">
            <article className="hl-split-card" data-hc-reveal="">
              <span className="hl-split-img">
                <Image
                  src="/taller/cilindro-hidraulico-fabricado.webp"
                  alt={t.hydraulicAlt}
                  fill
                  sizes="(max-width: 899px) 100vw, 280px"
                  className="object-cover"
                  style={{ objectPosition: "50% 40%" }}
                />
              </span>
              <div className="hl-split-body">
                <p className="hl-mini">{t.complementKicker}</p>
                <h3>{t.hydraulicTitle}</h3>
                <p>{t.hydraulicText}</p>
                <div className="hl-split-links">
                  <a href={whatsappService("hidraulico", undefined, english ? "en" : undefined)} target="_blank" rel="noopener" className="hl-text-link">
                    {t.quoteWa}
                    <span className="sr-only">{t.hydraulicSr}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link href={t.hydraulicHref} className="hl-text-link">
                    {t.hydraulicLink}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            <article className="hl-split-card" data-hc-reveal="">
              <span className="hl-split-img">
                <Image
                  src="/taller/torno-eje-fresadora.jpg"
                  alt={t.shopAlt}
                  fill
                  sizes="(max-width: 899px) 100vw, 280px"
                  className="object-cover"
                  style={{ objectPosition: "50% 45%" }}
                />
              </span>
              <div className="hl-split-body">
                <p className="hl-mini">{t.complementKicker}</p>
                <h3>{t.machineTitle}</h3>
                <ul>
                  <li><b>{t.lathe}</b> · {t.latheItems}</li>
                  <li><b>{t.mill}</b> · {t.millItems}</li>
                </ul>
                <div className="hl-split-links">
                  <a href={whatsappService("mecanizado", undefined, english ? "en" : undefined)} target="_blank" rel="noopener" className="hl-text-link">
                    {t.quoteWa}
                    <span className="sr-only">{t.machineSr}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link href={t.machineHref} className="hl-text-link">
                    {t.machineLink}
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
              <p className="hc-kicker"><i aria-hidden="true" />{t.zonesKicker}</p>
              <h2 id="zonas-francas">{t.zonesTitle}</h2>
              <p>{t.zonesText}</p>
            </div>
            <ul className="hl-zf-points">
              <li>
                <span className="hl-zf-ico" aria-hidden="true"><Building2 className="h-5 w-5" /></span>
                <div>
                  <b>{t.zonesInvoice}</b>
                  <span>{t.zonesInvoiceText}</span>
                </div>
              </li>
              <li>
                <span className="hl-zf-ico" aria-hidden="true"><Factory className="h-5 w-5" /></span>
                <div>
                  <b>{t.zonesPlants}</b>
                  <span>{t.zonesPlantsText}</span>
                </div>
              </li>
              <li>
                <span className="hl-zf-ico" aria-hidden="true"><Truck className="h-5 w-5" /></span>
                <div>
                  <b>{envioPais}</b>
                  <span>{t.zonesShipText}</span>
                </div>
              </li>
            </ul>
            <nav className="hl-pills" id="todas-las-lineas" aria-label={t.pillsAria}>
              <ul>
                {lineLinks.map((line) => (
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
            <p className="hc-kicker"><i aria-hidden="true" />{t.faqKicker}</p>
            <h2 id="preguntas-titulo">{t.faqTitle}</h2>
            <p className="hl-lead">{t.faqLead}</p>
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
              <p className="hl-close-kicker">{t.closeKicker}</p>
              <h2 id="cierre-cotizar">{t.closeTitle}</h2>
              <p>{t.closeLead} {t.hours}.</p>
            </div>
            <div className="hl-close-actions" data-fab-hide="">
              <a href={whatsappGeneral(english ? "en" : undefined)} target="_blank" rel="noopener" className="hl-close-wa">
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp {CONTACT.phone}
              </a>
              <a href={emailHref(english ? { lang: "en" } : undefined)} className="hl-close-mail">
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
