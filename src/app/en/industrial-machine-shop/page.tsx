import type { Metadata } from "next";
import { EnglishShop } from "@/components/en/EnglishShop";
import { englishMetadata } from "@/lib/seo";

const title = "Industrial machine shop in the Dominican Republic · Lathe and milling machine";
const description = "Machine-shop work with a lathe and a milling machine from a drawing or a sample in Santo Domingo, Dominican Republic. Send the drawing or photos of the part on WhatsApp and we will quote it.";

export const metadata: Metadata = englishMetadata(title, description, "/mecanizado");

export default function Page() {
  return <EnglishShop kind="shop" />;
}
