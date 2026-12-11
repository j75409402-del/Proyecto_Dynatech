import type { Metadata } from "next";
import { englishMetadata } from "@/lib/seo";
import { Phone, Mail, MapPin, Clock, Truck, ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { CONTACT, MAPS_URL, SITE, emailHref } from "@/lib/constants";
import { CallLink, WhatsAppOnlyLink } from "@/components/layout/PhoneLinks";
import { ENVIO_PAIS_EN, HOURS_EN } from "@/lib/i18n/copy";
import { whatsappGeneral } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { PageHero } from "@/components/page/PageHero";
import { Band } from "@/components/page/Blocks";
import { hoursLines, shortHours } from "@/components/page/TrustStrip";

const title = "Contact and industrial quotes in Santo Domingo";
const description = "Contact Dynatech Ingeniería SRL in Santo Domingo. Quote industrial services and supplies for companies and free zones in the Dominican Republic.";

export const metadata: Metadata = englishMetadata(title, description, "/contacto");

function ContactPanel() {
  return (
    <div className="contact-panel">
      <WhatsAppOnlyLink locale="en" className="contact-main">
        <WhatsAppIcon className="h-7 w-7 shrink-0" />
        <span>
          <span className="contact-label">WhatsApp only (messages, no calls)</span>
          <span className="contact-value">{CONTACT.whatsappDisplay}</span>
        </span>
        <ArrowUpRight className="ml-auto h-5 w-5 shrink-0" aria-hidden="true" />
      </WhatsAppOnlyLink>
      <ul>
        <li>
          <Phone className="h-5 w-5" aria-hidden="true" />
          <span><span className="contact-label">Calls</span><CallLink locale="en" className="contact-value block">{CONTACT.phone2}</CallLink></span>
        </li>
        <li>
          <Mail className="h-5 w-5" aria-hidden="true" />
          <span><span className="contact-label">Email</span><a href={emailHref({ lang: "en" })} className="contact-value [overflow-wrap:anywhere]">{CONTACT.email}</a></span>
        </li>
        <li>
          <Clock className="h-5 w-5" aria-hidden="true" />
          <span><span className="contact-label">Business hours</span><span className="contact-value">{hoursLines(HOURS_EN).map((l) => <span key={l} className="block">{l}</span>)}</span></span>
        </li>
        <li>
          <MapPin className="h-5 w-5" aria-hidden="true" />
          <span><span className="contact-label">{MAPS_URL ? "Address" : "Business location"}</span><span className="contact-value">{CONTACT.address}</span>
            {MAPS_URL && (<a href={MAPS_URL} target="_blank" rel="noopener" className="contact-map">Directions <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>)}</span>
        </li>
        <li>
          <Truck className="h-5 w-5" aria-hidden="true" />
          <span><span className="contact-label">Shipping</span><span className="contact-value">{ENVIO_PAIS_EN}</span></span>
        </li>
      </ul>
    </div>
  );
}

export default function EnglishContactPage() {
  return (
    <div>
      <PageHero
        locale="en"
        crumbs={[{ label: "Contact" }]}
        kicker={`${SITE.legalName} · RNC ${SITE.rnc}`}
        title="Contact"
        lead={<p>WhatsApp for messages. The other number is for calls. Email works too.</p>}
        quoteHref={whatsappGeneral("en")}
        secondary={{ href: "#form", label: "Write to us" }}
        note={`Hours: ${shortHours(HOURS_EN)}.`}
        visual={<ContactPanel />}
        trust={false}
      />
      <Band tone="light" id="form" labelledBy="formulario-titulo">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="section-kicker">Form</p>
            <h2 id="formulario-titulo" className="section-title">Write to us</h2>
            <p className="mt-5 max-w-md leading-relaxed text-steel-300">Photos and drawings, on WhatsApp.</p>
            <ul className="mt-8 space-y-3 text-[15px] text-steel-200">
              <li className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 bg-signal" aria-hidden="true" />Reference, part number or a photo of the nameplate</li>
              <li className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 bg-signal" aria-hidden="true" />Drawing, sample or measurements (mm or inches)</li>
              <li className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 bg-signal" aria-hidden="true" />Quantity, application and city</li>
            </ul>
          </div>
          <div className="border border-black/10 bg-white p-6 sm:p-8 lg:col-span-7">
            <ContactForm locale="en" />
          </div>
        </div>
      </Band>
    </div>
  );
}
