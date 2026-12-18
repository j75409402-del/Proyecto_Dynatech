import type { Metadata } from "next";
import { EnglishShop } from "@/components/en/EnglishShop";
import { englishMetadata } from "@/lib/seo";

const title = "Lathe and milling machine in Santo Domingo · Dynatech";
const description = "Lathe and milling machine in Santo Domingo. We machine parts from a drawing or a sample. Quote with the drawing or photos on WhatsApp or by email.";

export const metadata: Metadata = englishMetadata(title, description, "/mecanizado");

export default function Page() {
  return <EnglishShop kind="shop" />;
}
