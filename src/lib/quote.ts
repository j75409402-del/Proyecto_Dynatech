import { CONTACT, SITE } from "./constants";

/**
 * Flujo principal de cotización (decisión del dueño, 4-oct-2026): toda solicitud de
 * cotización pasa por `/cotizacion`, que mide el clic y redirige a WhatsApp Business
 * con un mensaje precargado. El formulario por correo quedó retirado como CTA.
 */

export type QuoteTemplate = "general" | "item" | "cilindro" | "solucion";

/**
 * Cotización por necesidad (mejora de conversión, oct-2026). Cada servicio lleva su propio
 * mensaje corto de WhatsApp y su clave de medición (`service` en Umami, sin datos personales).
 * Todos permiten empezar con una foto: no exigen medidas.
 */
export const QUOTE_SERVICES = {
  "neumatico-reparar": {
    product: "reparacion_cilindro_neumatico",
    message: "Hola Dynatech, quiero cotizar la reparación de un cilindro neumático. Les envío fotos del cilindro y de su placa.\n\nQué falla (fuga, golpe, no avanza…):\nCantidad:",
  },
  "neumatico-fabricar": {
    product: "fabricacion_cilindro_neumatico",
    message: "Hola Dynatech, quiero cotizar la fabricación de un cilindro neumático. Les envío el plano, una foto o la muestra.\n\nDiámetro x carrera (si lo tengo):\nCantidad:",
  },
  hidraulico: {
    product: "cilindro_hidraulico",
    message: "Hola Dynatech, quiero cotizar un cilindro hidráulico. Les envío fotos del cilindro o el plano.\n\n¿Reparar o fabricar?:\nCantidad:",
  },
  "hidraulico-reparar": {
    product: "reparacion_cilindro_hidraulico",
    message: "Hola Dynatech, quiero cotizar la reparación de un cilindro hidráulico. Les envío fotos del cilindro, sus conexiones y montajes.\n\nQué falla:\nCantidad:",
  },
  "hidraulico-fabricar": {
    product: "fabricacion_cilindro_hidraulico",
    message: "Hola Dynatech, quiero cotizar la fabricación de un cilindro hidráulico. Les envío el plano, una foto o la muestra.\n\nAplicación del equipo:\nCantidad:",
  },
  mecanizado: {
    product: "mecanizado",
    message: "Hola Dynatech, quiero cotizar el mecanizado de una pieza. Les envío el plano o fotos de la muestra con una referencia de tamaño.\n\nMaterial (si lo sé):\nCantidad:",
  },
  componente: {
    product: "componente_neumatico",
    message: "Hola Dynatech, busco un componente neumático (válvula, conexión, FRL u otro). Les envío el código o una foto de la placa.\n\nCantidad:",
  },
  foto: {
    product: "identificar_por_foto",
    message: "Hola Dynatech, no tengo la referencia. Les envío fotos de la pieza (y de su placa, si tiene) para que me ayuden a identificarla.\n\nQué hace en la máquina:\nCantidad:",
  },
} as const;

export type QuoteService = keyof typeof QUOTE_SERVICES;

export function isQuoteService(value: string | null | undefined): value is QuoteService {
  return !!value && Object.prototype.hasOwnProperty.call(QUOTE_SERVICES, value);
}

/** Servicio por defecto según la página de origen (CTA genéricos, botón flotante). */
export const SERVICE_BY_PATH: Record<string, QuoteService> = {
  "/servicios": "neumatico-reparar",
  "/cilindros-hidraulicos": "hidraulico",
  "/cilindros-neumaticos": "neumatico-fabricar",
  "/mecanizado": "mecanizado",
  "/neumatica": "componente",
  "/valvulas-neumaticas": "componente",
  "/sellos-y-componentes": "componente",
  "/en/services": "neumatico-reparar",
  "/en/hydraulic-cylinders": "hidraulico",
  "/en/pneumatic-cylinders": "neumatico-fabricar",
  "/en/industrial-machine-shop": "mecanizado",
  "/en/pneumatics": "componente",
  "/en/pneumatic-valves": "componente",
  "/en/seals-and-components": "componente",
};

/** Producto/servicio por página de origen (solo rutas comerciales públicas). */
export const PRODUCT_BY_PATH: Record<string, string> = {
  "/": "inicio",
  "/cilindros-neumaticos": "cilindros_neumaticos",
  "/cilindros-hidraulicos": "cilindros_hidraulicos",
  "/mecanizado": "mecanizado",
  "/servicios": "servicios_cilindros",
  "/sellos-y-componentes": "sellos_y_componentes",
  "/valvulas-neumaticas": "valvulas_neumaticas",
  "/neumatica": "neumatica",
  "/control-electrico": "control_electrico",
  "/sensores": "sensores",
  "/instrumentacion": "instrumentacion",
  "/resistencias-electricas": "resistencias_electricas",
  "/contacto": "contacto",
  "/nosotros": "nosotros",
  "/en": "inicio",
  "/en/pneumatic-cylinders": "cilindros_neumaticos",
  "/en/hydraulic-cylinders": "cilindros_hidraulicos",
  "/en/industrial-machine-shop": "mecanizado",
  "/en/services": "servicios_cilindros",
  "/en/seals-and-components": "sellos_y_componentes",
  "/en/pneumatic-valves": "valvulas_neumaticas",
  "/en/pneumatics": "neumatica",
  "/en/electrical-control": "control_electrico",
  "/en/sensors": "sensores",
  "/en/instrumentation": "instrumentacion",
  "/en/electric-heating-elements": "resistencias_electricas",
  "/en/contact": "contacto",
  "/en/about": "nosotros",
};

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmParams = Partial<Record<UtmKey, string>>;

/** UTM saneadas de una query. No incluye el resto de parámetros. */
export function readUtm(params: URLSearchParams): UtmParams {
  const out: UtmParams = {};
  for (const key of UTM_KEYS) {
    const value = cleanText(params.get(key), 80);
    if (value) out[key] = value;
  }
  return out;
}

function ownHosts(extraHost?: string | null): Set<string> {
  const own = new URL(SITE.url);
  const hosts = new Set([own.hostname, own.hostname.replace(/^www\./, ""), "localhost", "127.0.0.1"]);
  const extra = (extraHost ?? "").split(",")[0]?.trim().replace(/:\d+$/, "").toLowerCase() ?? "";
  if (extra && /^[a-z0-9.-]+$/.test(extra)) hosts.add(extra);
  return hosts;
}

/**
 * Completa las UTM que no vengan en /cotizacion con las de un Referer del propio sitio
 * (la visita aterrizó en otra página y el CTA no llegó a copiarlas). Un Referer externo no aporta UTM.
 */
export function mergeUtm(primary: UtmParams, referer: string | null | undefined, extraHost?: string | null): UtmParams {
  const out: UtmParams = { ...primary };
  if (!referer) return out;
  try {
    const url = new URL(referer);
    if (!ownHosts(extraHost).has(url.hostname)) return out;
    const extra = readUtm(url.searchParams);
    for (const key of UTM_KEYS) if (!out[key] && extra[key]) out[key] = extra[key];
  } catch {
    /* Referer inválido */
  }
  return out;
}

/**
 * Atribución de Google Ads (aprobado por el dueño, 14-oct-2026; nota `claude/coordinacion-ads-web.md`).
 * Solo una visita con utm_source=google Y utm_medium=cpc es un clic de anuncio pagado: entonces el
 * mensaje de WhatsApp incluye esta frase, también si se rechazó la analítica (en ese caso no se envía
 * ningún evento). Una visita orgánica de Google o sin parámetros no la lleva.
 */
export const PAID_AD_PHRASE = "Vengo de un anuncio de Google";
export const PAID_AD_PHRASE_EN = "I came from a Google ad";

export function isPaidGoogleAd(source: string | null | undefined, medium: string | null | undefined): boolean {
  return cleanText(source, 80).toLowerCase() === "google" && cleanText(medium, 80).toLowerCase() === "cpc";
}

/** Texto corto y seguro para mensaje y analítica: sin saltos, sin controles, máx. 90. */
export function cleanText(value: string | null | undefined, max = 90): string {
  return (value ?? "").replace(/[\u0000-\u001f\u007f<>]|\p{Cf}/gu, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

/** Solo la ruta (sin query ni hash) y solo si es del propio sitio. `extraHost` acepta el host de esta petición (vista previa). */
export function cleanPath(value: string | null | undefined, extraHost?: string | null): string {
  if (!value) return "";
  try {
    const url = new URL(value, SITE.url);
    if (!ownHosts(extraHost).has(url.hostname)) return "";
    return url.pathname.startsWith("/admin") ? "" : url.pathname.slice(0, 120);
  } catch {
    return "";
  }
}

export function slug(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 60);
}

/** Producto/servicio: el servicio elegido manda; luego el ítem, la línea y la página de origen. */
export function productFor(item: string, linea: string, sourcePage: string, tpl: QuoteTemplate, svc?: string | null): string {
  if (isQuoteService(svc)) return QUOTE_SERVICES[svc].product;
  if (item) return slug(item);
  if (linea) return slug(linea);
  if (tpl === "cilindro") return "cilindros_neumaticos";
  return PRODUCT_BY_PATH[sourcePage] ?? (sourcePage ? slug(sourcePage) : "general");
}

type QuoteMessageOptions = { tpl: QuoteTemplate; item?: string; linea?: string; sourcePage?: string; svc?: string | null; paidAd?: boolean; lang?: "en" | "es" };

/** Mensaje precargado de WhatsApp; si la visita viene de un anuncio pagado, termina con PAID_AD_PHRASE. */
export function buildQuoteMessage(opts: QuoteMessageOptions): string {
  const message = opts.lang === "en" ? baseQuoteMessageEn(opts) : baseQuoteMessage(opts);
  const phrase = opts.lang === "en" ? PAID_AD_PHRASE_EN : PAID_AD_PHRASE;
  return opts.paidAd ? `${message}\n\n${phrase}` : message;
}

function baseQuoteMessage(opts: QuoteMessageOptions): string {
  const item = cleanText(opts.item);
  const linea = cleanText(opts.linea);
  const origin = opts.sourcePage ? `\n\n(Desde ${SITE.url.replace(/^https?:\/\//, "")}${opts.sourcePage === "/" ? "" : opts.sourcePage})` : "";
  if (isQuoteService(opts.svc)) {
    // Un ítem concreto (p. ej. "Válvulas direccionales") se añade como referencia.
    const [intro, ...fields] = QUOTE_SERVICES[opts.svc].message.split("\n\n");
    return [intro, item ? `Sobre: ${item}` : "", ...fields].filter(Boolean).join("\n\n") + origin;
  }
  // Cilindros (AP-007): pedir los datos mínimos para cotizar en el primer mensaje.
  // Oct-2026: preguntas mínimas (se completan en la conversación); se empieza con una foto.
  const cylinderFields = `¿Fabricar o reparar?:\nCantidad:\n\nLes envío fotos del cilindro y su placa, o el plano.`;
  if (opts.tpl === "cilindro" && !item) {
    return `Hola Dynatech, necesito cotizar la reparación o fabricación de un cilindro neumático.\n\n${cylinderFields}${origin}`;
  }
  if (item || linea) {
    const details = item ? [item, linea && linea !== item ? `Línea: ${linea}` : ""].filter(Boolean).join(" · ") : linea;
    const fields = /cilindro/i.test(details) ? cylinderFields : `Código o referencia (o les envío una foto):\nCantidad:`;
    return `Hola Dynatech, solicito cotización sobre ${details}.\n\n${fields}${origin}`;
  }
  return `Hola Dynatech, quisiera cotizar. Les envío una foto, el código o el plano.\n\nQué necesito:\nCantidad:${origin}`;
}

const QUOTE_SERVICES_EN: Record<QuoteService, string> = {
  "neumatico-reparar": "Hello Dynatech, I want a quote to repair a pneumatic cylinder. I'll send photos of the cylinder and its nameplate.\n\nWhat's wrong (leak, impact, it won't extend…):\nQuantity:",
  "neumatico-fabricar": "Hello Dynatech, I want a quote to fabricate a pneumatic cylinder. I'll send the drawing, a photo or the sample.\n\nBore x stroke (if I have it):\nQuantity:",
  hidraulico: "Hello Dynatech, I want a quote for a hydraulic cylinder. I'll send photos of the cylinder or the drawing.\n\nRepair or fabricate?:\nQuantity:",
  "hidraulico-reparar": "Hello Dynatech, I want a quote to repair a hydraulic cylinder. I'll send photos of the cylinder, its ports and mounts.\n\nWhat's wrong:\nQuantity:",
  "hidraulico-fabricar": "Hello Dynatech, I want a quote to fabricate a hydraulic cylinder. I'll send the drawing, a photo or the sample.\n\nWhat the machine does:\nQuantity:",
  mecanizado: "Hello Dynatech, I want a quote for machine-shop work on a part. I'll send the drawing or photos of the sample with a size reference.\n\nMaterial (if I know it):\nQuantity:",
  componente: "Hello Dynatech, I'm looking for a pneumatic component (valve, fitting, FRL or other). I'll send the part number or a photo of the nameplate.\n\nQuantity:",
  foto: "Hello Dynatech, I don't have the reference. I'll send photos of the part (and of its nameplate, if it has one) so you can help me identify it.\n\nWhat it does on the machine:\nQuantity:",
};

function baseQuoteMessageEn(opts: QuoteMessageOptions): string {
  const item = cleanText(opts.item);
  const linea = cleanText(opts.linea);
  const origin = opts.sourcePage ? `\n\n(From ${SITE.url.replace(/^https?:\/\//, "")}${opts.sourcePage === "/" ? "" : opts.sourcePage})` : "";
  if (isQuoteService(opts.svc)) {
    const [intro, ...fields] = QUOTE_SERVICES_EN[opts.svc].split("\n\n");
    return [intro, item ? `About: ${item}` : "", ...fields].filter(Boolean).join("\n\n") + origin;
  }
  const cylinderFields = `Fabricate or repair?:\nQuantity:\n\nI'll send photos of the cylinder and its nameplate, or the drawing.`;
  if (opts.tpl === "cilindro" && !item) {
    return `Hello Dynatech, I need a quote to repair or fabricate a pneumatic cylinder.\n\n${cylinderFields}${origin}`;
  }
  if (item || linea) {
    const details = item ? [item, linea && linea !== item ? `Line: ${linea}` : ""].filter(Boolean).join(" · ") : linea;
    const fields = /cilindro|cylinder/i.test(details) ? cylinderFields : `Part number or reference (or I'll send a photo):\nQuantity:`;
    return `Hello Dynatech, I am requesting a quote for ${details}.\n\n${fields}${origin}`;
  }
  return `Hello Dynatech, I would like a quote. I'll send a photo, the part number or the drawing.\n\nWhat I need:\nQuantity:${origin}`;
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Enlace interno de cotización (mide y redirige). `from`/UTM los añade el navegador al hacer clic. */
export function quoteBridgeHref(opts: { tpl?: QuoteTemplate; item?: string; linea?: string; svc?: QuoteService; lang?: "en" } = {}): string {
  const params = new URLSearchParams();
  if (opts.svc) params.set("svc", opts.svc);
  if (opts.item) params.set("item", cleanText(opts.item));
  if (opts.linea) params.set("linea", cleanText(opts.linea));
  if (opts.tpl && opts.tpl !== "general" && opts.tpl !== "item") params.set("tpl", opts.tpl);
  if (opts.lang === "en") params.set("lang", "en");
  const q = params.toString();
  return `/cotizacion${q ? `?${q}` : ""}`;
}
