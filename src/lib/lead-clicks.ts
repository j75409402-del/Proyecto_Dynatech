/**
 * Clasifica un clic de cotización para el evento GA4 `generate_lead`.
 * No importa nada: el número y el correo los pasa quien llama (CONTACT).
 * No devuelve la URL: el mensaje de WhatsApp y el asunto del correo no se miden.
 */

export type LeadMethod = "whatsapp" | "email" | "phone";

export type LeadIds = {
  /** Dígitos del WhatsApp oficial, sin signos. Ej. 18092844336. */
  whatsappDigits: string;
  /** Dígitos del teléfono de llamadas. Hoy es el mismo número que WhatsApp. */
  callDigits?: string;
  /** Correo comercial, tal como está publicado. */
  email: string;
};

const WHATSAPP_HOSTS = new Set([
  "wa.me",
  "api.whatsapp.com",
  "web.whatsapp.com",
  "chat.whatsapp.com",
]);

function digits(value: string) {
  return value.replace(/\D/g, "");
}

function hostOf(url: URL) {
  return url.hostname.toLowerCase().replace(/^www\./, "");
}

function isWhatsappHost(host: string) {
  return WHATSAPP_HOSTS.has(host) || host.endsWith(".whatsapp.com");
}

function mailtoAddress(url: URL) {
  const raw = decodeURIComponent(url.pathname).replace(/^\/+/, "").split("?")[0] ?? "";
  return raw.trim().toLowerCase();
}

/** true si el enlace abre el correo comercial (mailto, /correo o redactor web con to=). */
function isSalesEmail(url: URL, email: string) {
  if (!email) return false;
  if (url.protocol === "mailto:") return mailtoAddress(url) === email;
  const to = (url.searchParams.get("to") ?? "").trim().toLowerCase();
  if (to !== email) return false;
  const host = hostOf(url);
  return host === "mail.google.com" || host === "outlook.live.com" || host.endsWith(".outlook.live.com");
}

/**
 * `whatsapp` para wa.me, api.whatsapp.com (y el resto de hosts de WhatsApp)
 * y los botones que pasan por /cotizacion (redirigen a wa.me).
 * `phone` para el tel: del número público. Si llamadas y WhatsApp comparten
 * dígitos, el tel: cuenta como llamada y el enlace de WhatsApp como whatsapp.
 * Un tel: que solo coincide con el dígito de WhatsApp (y no con el de llamadas)
 * sigue contando como whatsapp.
 * `email` para mailto del correo comercial, /correo y los
 * redactores de Gmail/Outlook que escriben a ese mismo buzón.
 */
export function leadClickMethod(href: string, base: string, ids: LeadIds): LeadMethod | null {
  const email = ids.email.trim().toLowerCase();
  const whatsappDigits = digits(ids.whatsappDigits);
  const callDigits = digits(ids.callDigits ?? "");
  let url: URL;
  try {
    url = new URL(href, base);
  } catch {
    return null;
  }

  const host = hostOf(url);
  if (isWhatsappHost(host)) return "whatsapp";
  if (url.protocol === "tel:") {
    const dialed = digits(url.pathname);
    if (callDigits && dialed === callDigits) return "phone";
    if (whatsappDigits && dialed === whatsappDigits) return "whatsapp";
    return null;
  }
  if (isSalesEmail(url, email)) return "email";

  let page: URL;
  try {
    page = new URL(base);
  } catch {
    return null;
  }
  if (url.origin !== page.origin) return null;
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (path === "/cotizacion" || path.startsWith("/cotizacion/")) return "whatsapp";
  if (path === "/correo") return "email";
  return null;
}
