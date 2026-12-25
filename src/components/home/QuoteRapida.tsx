"use client";

import { useId, useState } from "react";
import { ArrowRight, ScanSearch, Type } from "lucide-react";
import { CONTACT, emailHref } from "@/lib/constants";
import { quoteBridgeHref } from "@/lib/quote";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const COPY = {
  es: {
    kicker: "Cotiza ahora",
    title: "Cotización rápida en 1 paso",
    lead: "Elige cómo nos envías lo que necesitas. Te respondemos con la cotización por WhatsApp o correo.",
    via: "Por WhatsApp",
    step: "1 paso",
    photoTitle: "Foto de la placa",
    photoText: "Toma una foto de la placa del equipo",
    codeTitle: "Código",
    codeText: "Escribe el código o la referencia",
    codeLabel: "Código o referencia",
    codePlaceholder: "Ej. el código de la placa",
    codeItem: "Código o referencia",
    quote: "Cotizar",
    waTitle: "WhatsApp 809-284-4336",
    waText: "Te respondemos con tu cotización",
    waCta: "Cotizar por WhatsApp",
    orMail: "o por correo:",
  },
  en: {
    kicker: "Quote now",
    title: "Quick quote in 1 step",
    lead: "Choose how you send what you need. We reply with the quote on WhatsApp or by email.",
    via: "On WhatsApp",
    step: "1 step",
    photoTitle: "Nameplate photo",
    photoText: "Take a photo of the equipment nameplate",
    codeTitle: "Part number",
    codeText: "Type the part number or reference",
    codeLabel: "Part number or reference",
    codePlaceholder: "E.g. the part number on the nameplate",
    codeItem: "Part number or reference",
    quote: "Quote",
    waTitle: "WhatsApp 809-284-4336",
    waText: "We reply with your quote",
    waCta: "Quote on WhatsApp",
    orMail: "or by email:",
  },
} as const;

export function QuoteRapida({ locale = "es" }: { locale?: "es" | "en" }) {
  const t = COPY[locale];
  const lang = locale === "en" ? "en" as const : undefined;
  const inputId = useId();
  const [codigoAbierto, setCodigoAbierto] = useState(false);
  const [codigo, setCodigo] = useState("");

  const fotoHref = quoteBridgeHref(lang ? { svc: "foto", lang } : { svc: "foto" });
  const codigoDefault = quoteBridgeHref(lang ? { item: t.codeItem, lang } : { item: t.codeItem });
  const codigoHref = codigo.trim()
    ? quoteBridgeHref(lang ? { item: codigo.trim(), lang } : { item: codigo.trim() })
    : codigoDefault;
  const whatsappDirecto = `https://wa.me/${CONTACT.whatsapp}`;
  const quoteHref = quoteBridgeHref(lang ? { lang } : {});
  const mailHref = emailHref(lang ? { lang } : undefined);

  return (
    <section className="hc-quote" aria-labelledby="cotizacion-rapida" data-fab-hide="">
      <div className="container-max hc-quote-grid">
        <div className="hc-quote-copy" data-hc-reveal="">
          <p className="hc-kicker">{t.kicker}</p>
          <h2 id="cotizacion-rapida">{t.title}</h2>
          <p>{t.lead}</p>
        </div>
        <div className="hc-quote-card" data-hc-reveal="">
          <div className="hc-quote-head">
            <p>{t.via}</p>
            <span>{t.step}</span>
          </div>
          <a href={fotoHref} target="_blank" rel="noopener" className="hc-quote-step">
            <span className="hc-quote-ico" aria-hidden="true"><ScanSearch className="h-4 w-4" /></span>
            <span>
              <b>{t.photoTitle}</b>
              <small>{t.photoText}</small>
            </span>
            <ArrowRight className="hc-quote-arr h-4 w-4" aria-hidden="true" />
          </a>
          <button type="button" className="hc-quote-step" onClick={() => setCodigoAbierto(true)} aria-expanded={codigoAbierto} aria-controls={inputId}>
            <span className="hc-quote-ico" aria-hidden="true"><Type className="h-4 w-4" /></span>
            <span>
              <b>{t.codeTitle}</b>
              <small>{t.codeText}</small>
            </span>
            <ArrowRight className="hc-quote-arr h-4 w-4" aria-hidden="true" />
          </button>
          {codigoAbierto && (
            <div className="hc-quote-code">
              <label htmlFor={inputId}>{t.codeLabel}</label>
              <div>
                <input
                  id={inputId}
                  name="codigo"
                  value={codigo}
                  onChange={(event) => setCodigo(event.target.value)}
                  autoComplete="off"
                  placeholder={t.codePlaceholder}
                />
                <a href={codigoHref} target="_blank" rel="noopener" className="hc-quote-code-go">
                  {t.quote}
                </a>
              </div>
            </div>
          )}
          <a href={whatsappDirecto} target="_blank" rel="noopener" className="hc-quote-step hc-quote-dup">
            <span className="hc-quote-ico is-wa" aria-hidden="true"><WhatsAppIcon className="h-4 w-4" /></span>
            <span>
              <b>{t.waTitle}</b>
              <small>{t.waText}</small>
            </span>
            <ArrowRight className="hc-quote-arr h-4 w-4" aria-hidden="true" />
          </a>
          <a href={quoteHref} target="_blank" rel="noopener" className="hc-quote-go hc-quote-dup">
            <WhatsAppIcon className="h-5 w-5" />
            {t.waCta}
          </a>
          <p className="hc-quote-mail">
            {t.orMail}{" "}
            <a href={mailHref}>{CONTACT.email}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
