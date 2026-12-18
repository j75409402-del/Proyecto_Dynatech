import { CONTACT, telHref } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { cn } from "@/lib/utils";

/** Chat de WhatsApp del único número público (el mismo de las llamadas). */
export function whatsappHref() {
  return `https://wa.me/${CONTACT.whatsapp}`;
}

const COPY = {
  es: "Teléfono y WhatsApp",
  en: "Phone & WhatsApp",
} as const;

/**
 * Un solo número para llamar y para WhatsApp. El número se escribe una vez:
 * el enlace `tel:` lo muestra y el enlace de WhatsApp es la acción, sin repetirlo.
 */
export function PhoneAndWhatsApp({
  className,
  locale = "es",
  showLabel = true,
}: {
  className?: string;
  locale?: "es" | "en";
  /** false cuando un dt o un rótulo vecino ya dice «Teléfono y WhatsApp». */
  showLabel?: boolean;
}) {
  const label = COPY[locale];
  return (
    <span className={cn("phone-and-whatsapp", className)}>
      <a href={telHref(CONTACT.phone)}>{showLabel ? `${label}: ${CONTACT.phone}` : CONTACT.phone}</a>
      <a href={whatsappHref()} target="_blank" rel="noopener" className="phone-and-whatsapp-chat">
        <WhatsAppIcon className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
    </span>
  );
}
