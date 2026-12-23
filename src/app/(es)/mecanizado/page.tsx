import type { Metadata } from "next";
import { IndustrialServicePage } from "@/components/IndustrialServicePage";
import { SERVICIOS_ADICIONALES } from "@/lib/servicios";
import { commercialMetadata } from "@/lib/seo";

const service = SERVICIOS_ADICIONALES[1];
const title = "Torno y fresadora en Santo Domingo · Dynatech";
const description =
  "Torno y fresadora en Santo Domingo. Mecanizamos piezas bajo plano o muestra. Cotiza con el plano o fotos por WhatsApp o correo.";
export const metadata: Metadata = {
  ...commercialMetadata(title, description, `/${service.slug}`),
  title: { absolute: title },
  description,
};
export default function Page() { return <IndustrialServicePage service={service} />; }
