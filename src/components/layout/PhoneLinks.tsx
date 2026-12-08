import type { ReactNode } from "react";
import { CONTACT, telHref } from "@/lib/constants";

/** Chat de WhatsApp. Nunca un enlace tel:. */
export function whatsappOnlyHref() {
  return `https://wa.me/${CONTACT.whatsapp}`;
}

export function WhatsAppOnlyLink({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <a href={whatsappOnlyHref()} target="_blank" rel="noopener" className={className}>
      {children ?? <>Solo WhatsApp (mensajes, no llamadas) · {CONTACT.whatsappDisplay}</>}
    </a>
  );
}

export function CallLink({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <a href={telHref(CONTACT.phone2)} className={className}>
      {children ?? <>Llamadas: {CONTACT.phone2}</>}
    </a>
  );
}
