import type { Metadata } from "next";
import { alternatesFor } from "@/lib/i18n/paths";
import { commercialMetadata } from "@/lib/seo";
import { Phone, Mail, MapPin, Clock, Truck, ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { CONTACT, MAPS_URL, SITE, emailHref } from "@/lib/constants";
import { CallLink, WhatsAppOnlyLink } from "@/components/layout/PhoneLinks";
import { ENVIO_PAIS } from "@/lib/entrega";
import { whatsappGeneral } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { PageHero } from "@/components/page/PageHero";
import { Band } from "@/components/page/Blocks";
import { hoursLines, shortHours } from "@/components/page/TrustStrip";

export const metadata: Metadata = {
  ...commercialMetadata("Contacta a Dynatech Ingeniería SRL", "Contacta a Dynatech en Santo Domingo para cotizar servicios y suministros industriales en República Dominicana.", "/contacto"),
  title: "Contacto y cotizaciones industriales en Santo Domingo",
  description: "Contacta a Dynatech Ingeniería SRL en Santo Domingo. Cotiza servicios y suministros industriales para empresas y zonas francas en República Dominicana.",
  alternates: alternatesFor("/contacto"),
};

/** Canales de contacto (datos tal como están en constants.ts). WhatsApp es el canal principal de cotización. */
function ContactPanel() {
  return (
    <div className="contact-panel">
      <WhatsAppOnlyLink className="contact-main">
        <WhatsAppIcon className="h-7 w-7 shrink-0" />
        <span>
          <span className="contact-label">Solo WhatsApp (mensajes, no llamadas)</span>
          <span className="contact-value">{CONTACT.whatsappDisplay}</span>
        </span>
        <ArrowUpRight className="ml-auto h-5 w-5 shrink-0" aria-hidden="true" />
      </WhatsAppOnlyLink>
      <ul>
        <li>
          <Phone className="h-5 w-5" aria-hidden="true" />
          <span><span className="contact-label">Llamadas</span><CallLink className="contact-value block">{CONTACT.phone2}</CallLink></span>
        </li>
        <li>
          <Mail className="h-5 w-5" aria-hidden="true" />
          <span><span className="contact-label">Correo</span><a href={emailHref()} className="contact-value [overflow-wrap:anywhere]">{CONTACT.email}</a></span>
        </li>
        <li>
          <Clock className="h-5 w-5" aria-hidden="true" />
          <span><span className="contact-label">Horario comercial</span><span className="contact-value">{hoursLines().map((l) => <span key={l} className="block">{l}</span>)}</span></span>
        </li>
        <li>
          <MapPin className="h-5 w-5" aria-hidden="true" />
          <span><span className="contact-label">{MAPS_URL ? "Dirección" : "Ubicación comercial"}</span><span className="contact-value">{CONTACT.address}</span>
            {MAPS_URL && (<a href={MAPS_URL} target="_blank" rel="noopener" className="contact-map">Cómo llegar <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>)}</span>
        </li>
        <li>
          <Truck className="h-5 w-5" aria-hidden="true" />
          <span><span className="contact-label">Envíos</span><span className="contact-value">{ENVIO_PAIS}</span></span>
        </li>
      </ul>
    </div>
  );
}

export default function ContactoPage() {
  return (
    <div>
      <PageHero
        crumbs={[{ label: "Contacto" }]}
        kicker={`${SITE.legalName} · RNC ${SITE.rnc}`}
        title="Contacto"
        lead={<p>WhatsApp para mensajes. El otro número es para llamar. También por correo.</p>}
        quoteHref={whatsappGeneral()}
        secondary={{ href: "#formulario", label: "Escribir" }}
        note={`Atención: ${shortHours()}.`}
        visual={<ContactPanel />}
        trust={false}
      />

      <Band tone="light" id="formulario" labelledBy="formulario-titulo">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="section-kicker">Formulario</p>
            <h2 id="formulario-titulo" className="section-title">Escríbenos</h2>
            <p className="mt-5 max-w-md leading-relaxed text-steel-300">Fotos y planos, por WhatsApp.</p>
            <ul className="mt-8 space-y-3 text-[15px] text-steel-200">
              <li className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 bg-signal" aria-hidden="true" />Referencia, código o foto de la placa</li>
              <li className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 bg-signal" aria-hidden="true" />Plano, muestra o medidas (mm o pulgadas)</li>
              <li className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 bg-signal" aria-hidden="true" />Cantidad, aplicación y ciudad</li>
            </ul>
          </div>
          <div className="border border-black/10 bg-white p-6 sm:p-8 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Band>
    </div>
  );
}
