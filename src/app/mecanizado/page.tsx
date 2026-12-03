import type { Metadata } from "next";
import { IndustrialServicePage } from "@/components/IndustrialServicePage";
import { SERVICIOS_ADICIONALES } from "@/lib/servicios";
import { commercialMetadata } from "@/lib/seo";

const service = SERVICIOS_ADICIONALES[1];
const title = "Taller industrial en Santo Domingo. Cotiza por WhatsApp";
const description =
  "Taller industrial en Santo Domingo con torno y fresadora. Mecanizamos piezas bajo plano o muestra. Cotiza por WhatsApp y te confirmamos alcance y plazo.";
export const metadata: Metadata = {
  ...commercialMetadata(title, description, `/${service.slug}`),
  title: { absolute: title },
  description,
};
export default function Page() { return <IndustrialServicePage service={service} />; }
