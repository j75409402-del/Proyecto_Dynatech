import type { Metadata } from "next";
import Link from "next/link";
import { englishMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/LegalPage";
import { CONTACT, emailHref, telHref } from "@/lib/constants";
import { whatsappHref } from "@/components/layout/PhoneLinks";

export const metadata: Metadata = {
  ...englishMetadata("Returns policy", "Conditions for the return or exchange of products bought from Dynatech Ingeniería SRL.", "/devoluciones"),
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <LegalPage
      locale="en"
      updatedLabel="Last updated:"
      eyebrow="Support"
      title="Returns policy"
      updated="July 2026"
      intro="Because each order is confirmed in a direct quote with our team (there is no automatic checkout on the site), returns are also arranged directly."
      sections={[
        { heading: "General conditions", body: (
          <ul className="list-disc pl-5 space-y-1.5">
            <li>7 calendar days from delivery to request the return.</li>
            <li>The product must be unused, in its original packaging and with all its accessories.</li>
            <li>The matching invoice or purchase-order number is required.</li>
          </ul>
        ) },
        { heading: "Products that cannot be returned", body: (
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Products cut, assembled or modified to order (for example, custom cylinders or rods).</li>
            <li>Special-import products or factory orders made to the specification of the customer.</li>
            <li>Consumables and wear parts once they are installed (seals, gaskets, seal kits).</li>
            <li>Products damaged by misuse or incorrect installation.</li>
          </ul>
        ) },
        { heading: "Factory defects", body: (
          <p>
            If the product arrives with a manufacturing defect, it is handled under our{" "}
            <Link href="/en/warranty" className="text-signal hover:underline">warranty policy</Link>
            {" "}instead of this returns policy, at no cost to you.
          </p>
        ) },
        { heading: "How to request a return", body: (
          <p>
            Call us at{" "}
            <a href={telHref(CONTACT.phone)} className="text-signal hover:underline">{CONTACT.phone}</a>
            {" "}or write to us on{" "}
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="text-signal hover:underline">WhatsApp</a>
            {" "}or at{" "}
            <a href={emailHref({ lang: "en" })} className="text-signal hover:underline">{CONTACT.email}</a>
            {" "}with your invoice number and the reason for the return. We confirm whether it applies and arrange pickup or exchange.
          </p>
        ) },
        { heading: "Refunds", body: <p>Approved returns are resolved as a credit toward your next purchase or a refund by the same payment method, as agreed when the invoice was issued.</p> },
      ]}
    />
  );
}
