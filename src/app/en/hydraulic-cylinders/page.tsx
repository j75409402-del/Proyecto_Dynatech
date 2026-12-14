import type { Metadata } from "next";
import { EnglishShop } from "@/components/en/EnglishShop";
import { englishMetadata } from "@/lib/seo";

const title = "Hydraulic cylinders in Santo Domingo · Quote";
const description = "Repair and fabrication of hydraulic cylinders for plant maintenance and purchasing in Santo Domingo. Drawing, photo or sample. Quote on WhatsApp.";

export const metadata: Metadata = englishMetadata(title, description, "/cilindros-hidraulicos");

export default function Page() {
  return <EnglishShop kind="hydraulic" />;
}
