import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, ScanSearch, Wrench } from "lucide-react";
import { CONTACT, emailHref } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappGeneral } from "@/lib/whatsapp";
import { QuoteRapida } from "@/components/home/QuoteRapida";
import { HomeMotion } from "@/components/home/HomeMotion";

const COPY = {
  es: {
    kicker: "Suministros industriales · Santo Domingo",
    h1Before: "Cilindros neumáticos y ",
    h1Em: "suministros industriales",
    h1After: " en Santo Domingo",
    lead: "Fabricamos y reparamos cilindros neumáticos e hidráulicos. Cotiza rápido por foto o código.",
    send: "Enviar solicitud",
    contactHref: "/contacto",
    stageTag: "DYNATECH / NEUMÁTICA INDUSTRIAL",
    badgeKicker: "Línea principal",
    badgeTitle: "Cilindro neumático ISO",
    badgeText: "Fabricación · Reparación · Reconstrucción",
    isoAlt: "Cilindro neumático ISO",
    valveAlt: "Electroválvula neumática",
    fittingsAlt: "Fittings neumáticos",
    fittingsLabel: "Fittings",
    valveLabel: "Electroválvula",
    linesId: "nuestras-lineas",
    linesTitle: "Nuestras líneas",
    linesLead: "Todo lo que tu planta necesita, en un solo proveedor",
    seeAll: "Ver todas las líneas",
    pill: "Prioridad · Taller propio",
    cylindersTitle: "Cilindros neumáticos",
    cylindersText: "Estándar, fabricación a medida, reparación y reconstrucción.",
    cylindersHref: "/cilindros-neumaticos",
    pneumaticsTitle: "Neumática",
    pneumaticsText: "Mangueras, fittings, válvulas y electroválvulas.",
    pneumaticsHref: "/neumatica",
    sensorsTitle: "Sensores y fotoceldas",
    sensorsText: "Inductivos, capacitivos y fotoceldas.",
    sensorsHref: "/sensores",
    controlTitle: "Control eléctrico",
    controlText: "Breakers DIN, contactores y relés.",
    controlHref: "/control-electrico",
    heatersTitle: "Resistencias eléctricas",
    heatersText: "De banda, cartucho, inmersión y más.",
    heatersHref: "/resistencias-electricas",
    instTitle: "Instrumentación",
    instText: "Manómetros, transmisores, termocuplas y controladores de temperatura.",
    instHref: "/instrumentacion",
    instTags: ["Manómetros", "Transmisores", "Termocuplas"],
    instCta: "Cotizar instrumentación",
    trustLabel: "Datos de Dynatech",
    trustPlace: "Santo Domingo, RD",
    trustPlaceText: "Atención a plantas e industrias",
    trustShop: "Taller propio de torno y fresadora",
    trustShopText: "Fabricación, reparación y mecanizado",
    trustQuote: "Cotización por foto o código",
    trustQuoteText: "Por WhatsApp o correo",
    trustMailText: "Envíanos tu lista o el código",
  },
  en: {
    kicker: "Industrial supplies · Santo Domingo",
    h1Before: "Pneumatic cylinders and ",
    h1Em: "industrial supplies",
    h1After: " in Santo Domingo",
    lead: "We fabricate and repair pneumatic and hydraulic cylinders. Get a quote quickly with a photo or a part number.",
    send: "Send a request",
    contactHref: "/en/contact",
    stageTag: "DYNATECH / INDUSTRIAL PNEUMATICS",
    badgeKicker: "Main line",
    badgeTitle: "ISO pneumatic cylinder",
    badgeText: "Fabrication · Repair · Rebuild",
    isoAlt: "ISO pneumatic cylinder",
    valveAlt: "Pneumatic solenoid valve",
    fittingsAlt: "Pneumatic fittings",
    fittingsLabel: "Fittings",
    valveLabel: "Solenoid valve",
    linesId: "nuestras-lineas",
    linesTitle: "Our lines",
    linesLead: "Everything your plant needs, from one supplier",
    seeAll: "See all lines",
    pill: "Priority · In-house shop",
    cylindersTitle: "Pneumatic cylinders",
    cylindersText: "Standard, custom fabrication, repair and rebuild.",
    cylindersHref: "/en/pneumatic-cylinders",
    pneumaticsTitle: "Pneumatics",
    pneumaticsText: "Hose, fittings, valves and solenoid valves.",
    pneumaticsHref: "/en/pneumatics",
    sensorsTitle: "Sensors and photocells",
    sensorsText: "Inductive, capacitive and photocells.",
    sensorsHref: "/en/sensors",
    controlTitle: "Electrical control",
    controlText: "DIN breakers, contactors and relays.",
    controlHref: "/en/electrical-control",
    heatersTitle: "Electric heating elements",
    heatersText: "Band, cartridge, immersion and more.",
    heatersHref: "/en/electric-heating-elements",
    instTitle: "Instrumentation",
    instText: "Pressure gauges, transmitters, thermocouples and temperature controllers.",
    instHref: "/en/instrumentation",
    instTags: ["Pressure gauges", "Transmitters", "Thermocouples"],
    instCta: "Quote instrumentation",
    trustLabel: "Dynatech details",
    trustPlace: "Santo Domingo, DR",
    trustPlaceText: "Service to plants and industry",
    trustShop: "In-house lathe and milling shop",
    trustShopText: "Fabrication, repair and machining",
    trustQuote: "Quote by photo or part number",
    trustQuoteText: "On WhatsApp or by email",
    trustMailText: "Send us your list or the part number",
  },
} as const;

export function HomeCorporate({ locale = "es" }: { locale?: "es" | "en" }) {
  const t = COPY[locale];
  const english = locale === "en";

  return (
    <div className="home-corp">
      <HomeMotion />
      <section className="hc-hero" aria-labelledby="home-hero-title">
        <div className="container-max hc-hero-grid">
          <div className="hc-hero-copy">
            <p className="hc-kicker"><i aria-hidden="true" />{t.kicker}</p>
            <h1 id="home-hero-title">
              {t.h1Before}<em>{t.h1Em}</em>{t.h1After}
            </h1>
            <p className="hc-lead">{t.lead}</p>
            <div className="hc-hero-ctas" data-fab-hide="">
              <a href={whatsappGeneral(english ? "en" : undefined)} target="_blank" rel="noopener" className="hc-btn hc-btn-red">
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                WhatsApp {CONTACT.phone}
              </a>
              <Link href={t.contactHref} className="hc-btn hc-btn-line">
                {t.send}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hc-stage" aria-hidden="false">
            <div className="hc-panel">
              <span className="hc-corner hc-c1" />
              <span className="hc-corner hc-c2" />
              <span className="hc-corner hc-c3" />
              <span className="hc-corner hc-c4" />
              <p className="hc-stage-tag">{t.stageTag}</p>
              <div className="hc-badge">
                <p>{t.badgeKicker}</p>
                <b>{t.badgeTitle}</b>
                <span>{t.badgeText}</span>
              </div>
              <Image
                src="/images/home/cilindro_iso.webp"
                alt={t.isoAlt}
                width={900}
                height={428}
                priority
                fetchPriority="high"
                quality={85}
                className="hc-iso"
                sizes="(max-width: 767px) 86vw, 470px"
              />
              <Image
                src="/images/home/valvula.webp"
                alt={t.valveAlt}
                width={640}
                height={489}
                className="hc-val"
                sizes="(max-width: 767px) 34vw, 190px"
              />
              <Image
                src="/images/home/fittings.webp"
                alt={t.fittingsAlt}
                width={640}
                height={498}
                className="hc-fit"
                sizes="(max-width: 767px) 34vw, 190px"
              />
              <span className="hc-lbl hc-lbl-fit">{t.fittingsLabel}</span>
              <span className="hc-lbl hc-lbl-val">{t.valveLabel}</span>
            </div>
          </div>
        </div>
      </section>

      <QuoteRapida locale={locale} />

      <section className="hc-lines" id={t.linesId} aria-labelledby="nuestras-lineas-titulo">
        <div className="container-max">
          <div className="hc-lines-head" data-hc-reveal="">
            <h2 id="nuestras-lineas-titulo">
              {t.linesTitle}
              <span>{t.linesLead}</span>
            </h2>
            <a href="#todas-las-lineas" className="hc-more">{t.seeAll} <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>

          <div className="hc-bento">
            <Link href={t.cylindersHref} className="hc-card hc-card-big" data-hc-reveal="">
              <span className="hc-pill">{t.pill}</span>
              <h3>{t.cylindersTitle}</h3>
              <p>{t.cylindersText}</p>
              <span className="hc-big-imgs">
                <Image src="/images/home/cilindro_iso.webp" alt="" width={900} height={428} className="hc-big-a" sizes="196px" />
                <Image src="/images/home/valvula.webp" alt="" width={640} height={489} className="hc-big-b" sizes="84px" />
              </span>
              <span className="hc-go" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
            </Link>

            <Link href={t.pneumaticsHref} className="hc-card hc-card-sm" data-hc-reveal="">
              <span className="hc-thumbs">
                <Image src="/images/home/manguera_azul.webp" alt="" width={520} height={349} sizes="70px" />
                <Image src="/images/home/fittings.webp" alt="" width={640} height={498} sizes="70px" />
              </span>
              <span className="hc-card-tx">
                <h3>{t.pneumaticsTitle}</h3>
                <p>{t.pneumaticsText}</p>
              </span>
              <span className="hc-go" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
            </Link>

            <Link href={t.sensorsHref} className="hc-card hc-card-sm" data-hc-reveal="">
              <span className="hc-thumbs">
                <Image src="/images/home/inductivo.webp" alt="" width={480} height={200} sizes="70px" />
                <Image src="/images/home/capacitivo.webp" alt="" width={419} height={260} sizes="56px" />
              </span>
              <span className="hc-card-tx">
                <h3>{t.sensorsTitle}</h3>
                <p>{t.sensorsText}</p>
              </span>
              <span className="hc-go" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
            </Link>

            <Link href={t.controlHref} className="hc-card hc-card-sm" data-hc-reveal="">
              <span className="hc-thumbs">
                <Image src="/images/home/breaker.webp" alt="" width={359} height={420} sizes="56px" />
                <Image src="/images/home/contactor.webp" alt="" width={386} height={420} sizes="56px" />
              </span>
              <span className="hc-card-tx">
                <h3>{t.controlTitle}</h3>
                <p>{t.controlText}</p>
              </span>
              <span className="hc-go" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
            </Link>

            <Link href={t.heatersHref} className="hc-card hc-card-sm" data-hc-reveal="">
              <span className="hc-thumbs">
                <Image src="/images/home/banda_mica.webp" alt="" width={420} height={418} sizes="70px" />
                <Image src="/images/home/cartucho.webp" alt="" width={420} height={405} sizes="48px" />
              </span>
              <span className="hc-card-tx">
                <h3>{t.heatersTitle}</h3>
                <p>{t.heatersText}</p>
              </span>
              <span className="hc-go" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
            </Link>

            <div className="hc-card hc-card-wide" data-hc-reveal="">
              <span className="hc-wide-im">
                <Image src="/images/home/manometro.webp" alt="" width={277} height={360} sizes="64px" />
              </span>
              <span className="hc-card-tx">
                <h3>{t.instTitle}</h3>
                <p>{t.instText}</p>
              </span>
              <span className="hc-tags">
                {t.instTags.map((tag) => <span key={tag}>{tag}</span>)}
              </span>
              <Link href={t.instHref} className="hc-wide-link">
                {t.instCta}
                <ArrowRight className="hc-wide-arr h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="hc-trust" aria-label={t.trustLabel}>
        <div className="container-max hc-trust-grid" data-hc-reveal="">
          <div className="hc-trust-item">
            <span className="hc-trust-ico" aria-hidden="true"><MapPin className="h-5 w-5" /></span>
            <div>
              <b>{t.trustPlace}</b>
              <span>{t.trustPlaceText}</span>
            </div>
          </div>
          <div className="hc-trust-item">
            <span className="hc-trust-ico" aria-hidden="true"><Wrench className="h-5 w-5" /></span>
            <div>
              <b>{t.trustShop}</b>
              <span>{t.trustShopText}</span>
            </div>
          </div>
          <div className="hc-trust-item">
            <span className="hc-trust-ico" aria-hidden="true"><ScanSearch className="h-5 w-5" /></span>
            <div>
              <b>{t.trustQuote}</b>
              <span>{t.trustQuoteText}</span>
            </div>
          </div>
          <div className="hc-trust-item">
            <span className="hc-trust-ico" aria-hidden="true"><Mail className="h-5 w-5" /></span>
            <div>
              <b><a href={emailHref(english ? { lang: "en" } : undefined)}>{CONTACT.email}</a></b>
              <span>{t.trustMailText}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
