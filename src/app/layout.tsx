import { locationSchema } from "@/lib/operations";
import { AREA_SERVED_RD, AREA_SERVED_RD_EN } from "@/lib/seo";
import { headers } from "next/headers";
import type { Metadata } from "next";
import { Barlow, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE, CONTACT, ANALYTICS, CANONICAL_ORIGIN, PUBLIC_LOCATION } from "@/lib/constants";
import { PRIMARY_LINES_EN } from "@/lib/i18n/nav-en";
import { PRIMARY_LINES } from "@/lib/line-links";
import { CommercialTracking } from "@/components/CommercialTracking";
import { CookielessAnalytics } from "@/components/CookielessAnalytics";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { VercelWebAnalytics } from "@/components/VercelWebAnalytics";
import { ANALYTICS_CONSENT_KEY, GA_MEASUREMENT_ID, gaDisableKey } from "@/lib/ga4";
import { MobileQuoteFab } from "@/components/layout/MobileQuoteFab";
import { RevealObserver } from "@/components/motion/RevealObserver";
import "./globals.css";

const organizationJsonLdEn = {
  "@context": "https://schema.org",
  ...locationSchema(PUBLIC_LOCATION),
  "@id": `${SITE.url}/#business`,
  legalName: SITE.legalName,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/brand/dynatech-logo.png`,
  description:
    "Dynatech Ingeniería SRL is an industrial supplier in the Dominican Republic. Pneumatic cylinders come first: standard cylinders, plus custom fabrication, repair and rebuilds. Also valves, FRL units, fittings and hose; electrical control, sensors, instrumentation and electric heating elements. Original parts by part number. Lathe and milling work in the industrial machine shop, and hydraulic cylinders.",
  email: CONTACT.email,
  telephone: CONTACT.phone2,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: CONTACT.phone2,
      areaServed: "DO",
      availableLanguage: ["en", "es"],
    },
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `https://wa.me/${CONTACT.whatsapp}`,
      areaServed: "DO",
      availableLanguage: ["en", "es"],
    },
  ],
  knowsAbout: [
    "Pneumatic cylinders",
    "Standard pneumatic cylinders",
    "Custom pneumatic cylinder fabrication",
    "Pneumatic cylinder repair",
    "Pneumatic cylinder rebuilds",
    "Pneumatic valves",
    "FRL units",
    "Industrial pneumatics",
    "Industrial electrical control",
    "Industrial sensors",
    "Industrial instrumentation",
    "Electric heating elements",
    "Hydraulic cylinders",
    "Industrial machine shop",
  ],
  areaServed: AREA_SERVED_RD_EN,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  ...locationSchema(PUBLIC_LOCATION),
  "@id": `${SITE.url}/#business`,
  legalName: SITE.legalName,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/brand/dynatech-logo.png`,
  description:
    "Dynatech Ingeniería SRL es un suplidor industrial en República Dominicana. Lo principal son los cilindros neumáticos: suministro, fabricación y reparación. También válvulas, unidades FRL, conexiones y mangueras; control eléctrico, sensores, instrumentación y resistencias eléctricas. Piezas originales Festo y SMC por código. Mecanizado en torno y fresadora, y cilindros hidráulicos.",
  email: CONTACT.email,
  telephone: CONTACT.phone2,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: CONTACT.phone2,
      areaServed: "DO",
      availableLanguage: "es",
    },
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `https://wa.me/${CONTACT.whatsapp}`,
      areaServed: "DO",
      availableLanguage: "es",
    },
  ],
  knowsAbout: [
    "Fabricación y reparación de cilindros neumáticos e hidráulicos",
    "Cilindros neumáticos",
    "Fabricación de cilindros neumáticos",
    "Reparación de cilindros neumáticos",
    "Piezas originales Festo",
    "Piezas originales SMC",
    "Válvulas neumáticas",
    "Unidades FRL",
    "Neumática industrial",
    "Control eléctrico industrial",
    "Sensores industriales",
    "Instrumentación industrial",
    "Resistencias eléctricas",
    "Cilindros hidráulicos",
    "Mecanizado en torno y fresadora",
  ],
  areaServed: AREA_SERVED_RD,
};

/** Copia legible de la barra principal. Google no promete sitelinks a partir de este marcado. */
function siteNavJsonLd(english: boolean) {
  const lines = english ? PRIMARY_LINES_EN : PRIMARY_LINES;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: english ? "Main lines" : "Líneas principales",
    itemListElement: lines.map((line, index) => ({
      "@type": "SiteNavigationElement",
      position: index + 1,
      name: line.label,
      url: `${CANONICAL_ORIGIN}${line.href}`,
    })),
  };
}

const display = Barlow({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-display",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_ORIGIN),
  title: {
    default: `${SITE.name} · ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "proveedor industrial República Dominicana",
    "neumática industrial",
    "control eléctrico industrial",
    "sensores industriales",
    "instrumentación industrial",
    "resistencias eléctricas industriales",
    "cilindros neumáticos República Dominicana",
    "reparación de cilindros neumáticos",
    "Dynatech",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "es_DO",
    type: "website",
    images: [{
      url: "/industrial-editorial.webp",
      width: 1536,
      height: 1024,
      alt: "Imagen editorial de maquinaria industrial",
    }],
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
  },
};

const gaDisable = gaDisableKey();
const gaBootstrap = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
try {
  var off = location.pathname.indexOf("/admin") === 0 || navigator.doNotTrack === "1";
  if (!off) off = localStorage.getItem(${JSON.stringify(ANALYTICS_CONSENT_KEY)}) === "rejected";
  if (off) window[${JSON.stringify(gaDisable)}] = true;
} catch (e) {}
if (!window[${JSON.stringify(gaDisable)}]) {
  gtag("js", new Date());
  gtag("config", ${JSON.stringify(GA_MEASUREMENT_ID)}, {
    page_path: location.pathname,
    page_location: location.origin + location.pathname
  });
}
`;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const requestHeaders = await headers();
  const english = requestHeaders.get("x-locale") === "en";
  return (
    <html
      lang={english ? "en" : "es-DO"}
      className={`${display.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#F4F5F6] font-sans text-surface antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(english ? organizationJsonLdEn : organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavJsonLd(english)) }}
        />
        <Script id="ga4-bootstrap" strategy="beforeInteractive">{gaBootstrap}</Script>
        <Script id="ga4-loader" src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
        <GoogleAnalytics />
        <CommercialTracking />
        <CookielessAnalytics websiteId={ANALYTICS.umamiWebsiteId} scriptUrl={ANALYTICS.umamiScriptUrl} />
        <VercelWebAnalytics />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileQuoteFab />
        <RevealObserver />
      </body>
    </html>
  );
}
