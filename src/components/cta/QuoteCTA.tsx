import { ArrowRight } from "lucide-react";
import { CONTACT, telHref } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappCylinderService } from "@/lib/whatsapp";
import { quoteBridgeHref } from "@/lib/quote";
import { HOURS_EN, QUOTE_WHATSAPP_EN } from "@/lib/i18n/copy";
import { shortHours } from "@/components/page/TrustStrip";

type Props = {
  eyebrow?: string;
  title?: string;
  /** Elemento que se agrega al mensaje de WhatsApp. */
  quoteItem?: string;
  /** Línea que se agrega al mensaje de WhatsApp. */
  quoteTipo?: string;
  ctaLabel?: string;
  /** Texto bajo el título. */
  text?: string;
  /** Enlace de WhatsApp con mensaje propio (por defecto, el de cilindros). */
  whatsappHref?: string;
  locale?: "es" | "en";
};

/**
 * Cotización por WhatsApp con el elemento y la línea: pasa por /cotizacion, que mide el
 * clic (quote_whatsapp_click) y redirige a WhatsApp Business con el mensaje precargado.
 */
export function quoteHref(item?: string, tipo?: string, lang?: "en") {
  return quoteBridgeHref({ item, linea: tipo && tipo !== item ? tipo : undefined, ...(lang === "en" ? { lang: "en" as const } : {}) });
}

/**
 * Cierre común de todas las páginas: lleva siempre a la cotización. Fondo oscuro a
 * propósito con `surface` (el tono casi negro del sistema) — la escala `carbon` es clara.
 */
export function QuoteCTA({
  eyebrow = "Fabricación · Reparación · Reconstrucción",
  title = "Cotiza tu cilindro",
  quoteItem,
  quoteTipo,
  ctaLabel = "Cotizar por WhatsApp",
  text = "Plano, foto o muestra.",
  whatsappHref,
  locale = "es",
}: Props) {
  const english = locale === "en";
  const label = english && ctaLabel === "Cotizar por WhatsApp" ? QUOTE_WHATSAPP_EN : ctaLabel;
  return (
    <section className="quote-close">
      <div className="container-max quote-close-grid">
        <div>
          <p className="quote-close-kicker">{eyebrow}</p>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div data-fab-hide="">
          <a href={whatsappHref ?? (quoteItem ? quoteHref(quoteItem, quoteTipo, english ? "en" : undefined) : whatsappCylinderService(english ? "en" : undefined))} target="_blank" rel="noopener" className="btn-primary min-h-12 px-6"><WhatsAppIcon className="h-5 w-5" />{label}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          <p className="quote-close-note">{english ? "Phone & WhatsApp" : "Teléfono y WhatsApp"}: <a href={telHref(CONTACT.phone)} className="text-inherit underline decoration-white/40 underline-offset-[3px] hover:text-white">{CONTACT.phone}</a>. {english ? shortHours(HOURS_EN) : shortHours()}.</p>
        </div>
      </div>
    </section>
  );
}
