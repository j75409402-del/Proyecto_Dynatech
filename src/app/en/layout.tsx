import { SiteDocument, siteMetadata } from "@/components/layout/SiteDocument";
import "../globals.css";

export const metadata = siteMetadata;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
