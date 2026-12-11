import Link from "next/link";
import Image from "next/image";
import { headers } from "next/headers";
import { CONTACT, MAPS_URL, NAV, SITE, SOCIAL, emailHref } from "@/lib/constants";
import { CallLink, WhatsAppOnlyLink } from "@/components/layout/PhoneLinks";
import { ENVIO_PAIS } from "@/lib/entrega";
import { ENVIO_PAIS_EN, HOURS_EN, QUOTE_WHATSAPP_EN } from "@/lib/i18n/copy";
import { solucionesEn } from "@/lib/i18n/lines-en";
import { toEnglish } from "@/lib/i18n/paths";
import { SUPPLY_LINE_LINKS, TALLER_LINE_LINKS } from "@/lib/line-links";
import { Reveal } from "@/components/motion/Reveal";
import { whatsappCylinderService } from "@/lib/whatsapp";
import { hoursLines } from "@/components/page/TrustStrip";

const solutionLinks = [{ label: "Catálogo completo", href: "/catalogo" }, ...SUPPLY_LINE_LINKS];

/** Taller y componentes. Las líneas usan el mismo texto que la portada. */
const serviceLinks = [
  { label: "Reparación de cilindros neumáticos", href: "/servicios" },
  ...TALLER_LINE_LINKS,
  ...NAV.especialidades,
];

const companyLinks = [
  { label: "Nosotros",               href: "/nosotros" },
  { label: "Contacto",               href: "/contacto" },
];

const legalLinks = [
  { label: "Garantías",            href: "/garantias" },
  { label: "Devoluciones",         href: "/devoluciones" },
  { label: "Privacidad",           href: "/privacidad" },
  { label: "Términos y condiciones", href: "/terminos" },
];

export async function Footer() {
  const requestHeaders = await headers();
  const english = requestHeaders.get("x-locale") === "en";
  const locale = english ? "en" as const : "es" as const;
  const products = english
    ? [{ label: "Full catalog", href: "/en/catalog" }, ...solucionesEn().map((s) => ({ label: s.title, href: toEnglish(`/${s.slug}`) }))]
    : solutionLinks;
  const services = english
    ? [
        { label: "Pneumatic cylinder repair", href: "/en/services" },
        { label: "Custom pneumatic cylinders", href: "/en/pneumatic-cylinders" },
        { label: "Hydraulic cylinder repair", href: "/en/hydraulic-cylinders" },
        { label: "Industrial machine shop", href: "/en/industrial-machine-shop" },
        { label: "Pneumatic valves", href: "/en/pneumatic-valves" },
        { label: "Seals and components", href: "/en/seals-and-components" },
      ]
    : serviceLinks;
  const company = english
    ? [
        { label: "About", href: "/en/about" },
        { label: "Contact", href: "/en/contact" },
        { label: "Warranty", href: "/en/warranty" },
        { label: "Returns", href: "/en/returns" },
        { label: "Privacy", href: "/en/privacy" },
        { label: "Terms and conditions", href: "/en/terms" },
      ]
    : [...companyLinks, ...legalLinks];
  return (
    <footer className="site-footer bg-surface text-white border-t border-white/10">
      <div className="container-max py-16">
        <Reveal className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand + tagline */}
          <div className="col-span-2 lg:col-span-3">
            {/* Misma marca oficial, en claro y con fondo transparente, para el pie oscuro. El header sigue con el lockup horizontal. */}
            <Image
              src="/brand/dynatech-logo-oficial-claro.png"
              alt={`${SITE.shortName} Ingeniería SRL. ${SITE.brandTagline}`}
              width={640}
              height={598}
              sizes="164px"
              className="mb-4 h-auto w-[148px] sm:w-[164px]"
            />
            <p className="text-sm text-steel-300 leading-relaxed max-w-sm">
              {english ? "Industrial supply by quote." : "Suministro industrial bajo cotización."}
            </p>
            <Link href={english ? "/en/applications" : "/aplicaciones"} className="mt-3 inline-flex min-h-10 items-center text-sm text-steel-200 hover:text-signal">{english ? "Applications" : "Aplicaciones"}</Link>
          </div>

          {/* Productos */}
          <div className="lg:col-span-2">
            <div className="eyebrow mb-4">{english ? "Products" : "Productos"}</div>
            <ul className="space-y-1">
              {products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-10 items-center text-sm text-steel-200 hover:text-signal transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cilindros y servicios */}
          <div className="lg:col-span-2">
            <div className="eyebrow mb-4">{english ? "Services" : "Servicios"}</div>
            <ul className="space-y-1">
              {services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-10 items-center text-sm text-steel-200 hover:text-signal transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={whatsappCylinderService(english ? "en" : undefined)}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-10 items-center text-sm text-steel-200 hover:text-signal transition-colors"
                >
                  {english ? QUOTE_WHATSAPP_EN : "Cotizar por WhatsApp"}
                </a>
              </li>
            </ul>
          </div>

          {/* Empresa + ayuda / legal (móvil: a todo el ancho en 2 columnas, sin hueco al lado) */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2">
            <div className="eyebrow mb-4">{english ? "Company" : "Empresa"}</div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:block sm:space-y-1">
              {company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-10 items-center text-sm text-steel-200 hover:text-signal transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="col-span-2 min-w-0 sm:col-span-1 lg:col-span-3">
            <div className="eyebrow mb-4">{english ? "Contact" : "Contacto"}</div>
            <dl className="footer-facts">
              <div>
                <dt>{english ? "Address" : "Dirección"}</dt>
                <dd>{CONTACT.address}{MAPS_URL && (<a href={MAPS_URL} target="_blank" rel="noopener">{english ? "Directions" : "Cómo llegar"}</a>)}</dd>
              </div>
              <div>
                <dt>{english ? "Shipping" : "Envíos"}</dt>
                <dd>{english ? ENVIO_PAIS_EN : ENVIO_PAIS}</dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd><WhatsAppOnlyLink locale={locale} /></dd>
              </div>
              <div>
                <dt>{english ? "Calls" : "Llamadas"}</dt>
                <dd><CallLink locale={locale} /></dd>
              </div>
              <div>
                <dt>{english ? "Email" : "Correo"}</dt>
                <dd><a href={emailHref(english ? { lang: "en" } : undefined)} className="[overflow-wrap:anywhere]">{CONTACT.email}</a></dd>
              </div>
              <div>
                <dt>{english ? "Hours" : "Horario"}</dt>
                <dd>{hoursLines(english ? HOURS_EN : undefined).map((l) => <span key={l}>{l}</span>)}</dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <div className="hairline my-10" />

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-xs text-steel-400 font-mono">
            © {new Date().getFullYear()} {SITE.name} SRL · RNC {SITE.rnc} · Santo Domingo, RD
          </p>
          <div className="flex gap-4 text-sm">
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center text-steel-400 hover:text-signal transition-colors"
            >
              Instagram
            </a>
            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center text-steel-400 hover:text-signal transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
