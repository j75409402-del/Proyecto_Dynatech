import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { alternatesFor, languageAlternates, toEnglish } from "@/lib/i18n/paths";

/** País atendido. No sustituye la dirección de Santo Domingo del LocalBusiness. */
export const AREA_SERVED_RD = {
  "@type": "Country" as const,
  name: "República Dominicana",
  identifier: "DO",
};

export const AREA_SERVED_RD_EN = {
  "@type": "Country" as const,
  name: "Dominican Republic",
  identifier: "DO",
};

export function commercialMetadata(title: string, description: string, path: string, image = "/industrial-editorial.webp"): Metadata {
  return {
    title,
    description,
    alternates: alternatesFor(path),
    openGraph: { title, description, url: path, siteName: SITE.name, locale: "es_DO", type: "website", images: [{ url: image }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Titles and canonical for an English page. `esPath` is the Spanish URL it alternates with. */
export function englishMetadata(title: string, description: string, esPath: string, image = "/industrial-editorial.webp"): Metadata {
  const path = toEnglish(esPath);
  return {
    title: { absolute: title },
    description,
    alternates: languageAlternates(esPath, "en"),
    openGraph: { title, description, url: path, siteName: SITE.name, locale: "en", type: "website", images: [{ url: image }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
