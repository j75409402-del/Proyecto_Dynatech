import { SiteDocument, siteMetadata } from "@/components/layout/SiteDocument";
import "../globals.css";

export const metadata = siteMetadata;

export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="es">{children}</SiteDocument>;
}
