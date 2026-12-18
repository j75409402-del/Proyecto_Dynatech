import type { Metadata } from "next";
import { EnglishShop } from "@/components/en/EnglishShop";
import { englishMetadata } from "@/lib/seo";

const title = "Hydraulic cylinders in Santo Domingo · Dynatech";
const description = "Repair and fabrication of hydraulic cylinders in Santo Domingo, Dominican Republic. Drawing, photo or sample. Quote on WhatsApp or by email.";

export const metadata: Metadata = englishMetadata(title, description, "/cilindros-hidraulicos");

export default function Page() {
  return <EnglishShop kind="hydraulic" />;
}
