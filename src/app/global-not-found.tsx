import { headers } from "next/headers";
import { SiteDocument, siteMetadata } from "@/components/layout/SiteDocument";
import SpanishNotFound from "./(es)/not-found";
import EnglishNotFound from "./en/not-found";
import "./globals.css";

export const metadata = siteMetadata;

/** 404 para URLs que no caen en el árbol español ni en `/en`. */
export default async function GlobalNotFound() {
  const english = (await headers()).get("x-locale") === "en";
  return (
    <SiteDocument locale={english ? "en" : "es"}>
      {english ? <EnglishNotFound /> : <SpanishNotFound />}
    </SiteDocument>
  );
}
