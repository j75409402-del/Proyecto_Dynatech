import type { ReactNode } from "react";
import { CONTACT, telHref } from "@/lib/constants";
import { CALLS_EN, WHATSAPP_ONLY_EN } from "@/lib/i18n/copy";

/** Chat de WhatsApp. Nunca un enlace tel:. */
export function whatsappOnlyHref() {
  return `https://wa.me/${CONTACT.whatsapp}`;
}

export function WhatsAppOnlyLink({ className, children, locale = "es" }: { className?: string; children?: ReactNode; locale?: "es" | "en" }) {
  const label = locale === "en" ? WHATSAPP_ONLY_EN : "Solo WhatsApp (mensajes, no llamadas)";
  return (
    <a href={whatsappOnlyHref()} target="_blank" rel="noopener" className={className}>
      {children ?? <>{label} · {CONTACT.whatsappDisplay}</>}
    </a>
  );
}

export function CallLink({ className, children, locale = "es" }: { className?: string; children?: ReactNode; locale?: "es" | "en" }) {
  const label = locale === "en" ? CALLS_EN : "Llamadas";
  return (
    <a href={telHref(CONTACT.phone2)} className={className}>
      {children ?? <>{label}: {CONTACT.phone2}</>}
    </a>
  );
}
