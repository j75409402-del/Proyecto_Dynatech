import { OPERATIONS, publicLocation } from "@/lib/operations";

export const SITE = {
  name: "Dynatech Ingeniería",
  legalName: "Dynatech Ingeniería SRL",
  shortName: "Dynatech",
  tagline: "Suministro industrial bajo cotización y pedido",
  brandTagline: "Excellent Under Pressure.",
  description:
    "Suministro industrial bajo cotización y pedido para empresas y zonas francas en República Dominicana. Especialistas en neumática y componentes de automatización.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.dynatech.com.do",
  rnc: "133-45350-9",
} as const;

/** Host canónico. Las visitas con parámetros (UTM de Google Business) se consolidan aquí. */
export const CANONICAL_ORIGIN = "https://www.dynatech.com.do";

function queryValue(value: string | undefined) {
  return (value ?? "").replace(/[\u0000-\u001f\u007f<>]|\p{Cf}/gu, " ").replace(/\s+/g, " ").trim().slice(0, 90);
}

/**
 * Enlace interno al correo comercial. `/correo` mide el clic y redirige al mailto
 * con asunto y cuerpo. `from` y las UTM las añade el navegador al hacer clic.
 */
export function emailHref(context?: { item?: string; linea?: string; lang?: "en" }) {
  const params = new URLSearchParams();
  const item = queryValue(context?.item);
  const linea = queryValue(context?.linea);
  if (item) params.set("item", item);
  if (linea) params.set("linea", linea);
  if (context?.lang === "en") params.set("lang", "en");
  const q = params.toString();
  return q ? `/correo?${q}` : "/correo";
}

/** Único número público: llamadas (tel:) y WhatsApp (wa.me). */
const PUBLIC_PHONE = "+1 (809) 284-4336";

const CONTACT_DETAILS = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "18092844336",
  whatsappDisplay: PUBLIC_PHONE,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "cotizaciones.dynatech@outlook.com",
  phone: PUBLIC_PHONE,
  /** Número 2158 confirmado por el dueño el 16-oct-2026. */
  address: "Av. Rómulo Betancourt 2158, Santo Domingo, República Dominicana",
  streetAddress: "Av. Rómulo Betancourt 2158",
  locality: "Santo Domingo",
  hours: "Lunes a Viernes · 8:00 AM - 4:00 PM · Sábado · 8:00 AM - 12:00 PM",
} as const;

/** Proyección pública: hoy mantiene exactamente la dirección y horarios confirmados. */
export const PUBLIC_LOCATION = publicLocation(OPERATIONS.location, CONTACT_DETAILS);
export const CONTACT = { ...CONTACT_DETAILS, ...PUBLIC_LOCATION };
export const MAPS_URL = PUBLIC_LOCATION.mapUrl;

/** Texto visible del único número, para llamadas y WhatsApp. */
export function phoneAndWhatsappLine(locale: "es" | "en" = "es") {
  const label = locale === "en" ? "Phone & WhatsApp" : "Teléfono y WhatsApp";
  return `${label}: ${CONTACT.phone}`;
}

/** Enlace tel: sin espacios ni signos de formato. */
export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** Umami Cloud (sin cookies). El ID es público; el envío servidor de /cotizacion usa la API /api/send. */
export const ANALYTICS = {
  // NEXT_PUBLIC_DISABLE_ANALYTICS=1 (pruebas locales y entorno Preview de Vercel, desde 15-oct-2026) evita contaminar las métricas de producción.
  umamiWebsiteId: process.env.NEXT_PUBLIC_DISABLE_ANALYTICS === "1" ? "" : "4bbea860-f2e7-4268-9476-190563eeab0a",
  umamiScriptUrl: "https://cloud.umami.is/script.js",
  umamiApiUrl: process.env.UMAMI_API_URL ?? "https://cloud.umami.is/api/send",
} as const;

export const SOCIAL = {
  instagram: "https://www.instagram.com/dynatech_ingenieria",
  linkedin: "https://linkedin.com/company/dynatech-do",
} as const;

/** Ancla del menú para /cilindros-neumaticos. El H1 y el title de esa página no mezclan el hidráulico. */
export const LINEA_CILINDROS =
  "Fabricación y reparación de cilindros neumáticos e hidráulicos";

export const NAV = {
  /** Fuera de la barra de líneas. */
  main: [
    { label: "Nosotros", short: "Nosotros", href: "/nosotros" },
    { label: "Contacto", short: "Contacto", href: "/contacto" },
  ],
  /** Taller. El menú conserva la frase de neumáticos e hidráulicos; el H1 de la página no. */
  cilindros: [
    { label: LINEA_CILINDROS, href: "/cilindros-neumaticos" },
    { label: "Reparación y reconstrucción", href: "/servicios" },
    { label: "Cilindros hidráulicos", href: "/cilindros-hidraulicos" },
    { label: "Taller industrial", href: "/mecanizado" },
  ],
  /** Componentes neumáticos con página propia (menú y pie). */
  especialidades: [
    { label: "Válvulas neumáticas", href: "/valvulas-neumaticas" },
    { label: "Sellos y componentes", href: "/sellos-y-componentes" },
  ],
  cta: { label: "Cotizar por WhatsApp", href: "/cotizacion" },
} as const;
