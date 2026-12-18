import type { Metadata } from "next";
import { englishMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/LegalPage";
import { CONTACT, emailHref, telHref } from "@/lib/constants";
import { whatsappHref } from "@/components/layout/PhoneLinks";

export const metadata: Metadata = {
  ...englishMetadata("Warranty", "Warranty conditions for work and parts from Dynatech Ingeniería SRL.", "/garantias"),
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <LegalPage
      locale="en"
      updatedLabel="Last updated:"
      eyebrow="Support"
      title="Warranty"
      updated="July 2026"
      intro="If a fabrication or repair job includes a warranty, its scope is confirmed in the quote. For imported parts, we pass on the manufacturer's warranty and handle the claim on your behalf."
      sections={[
        { heading: "Coverage", body: <p>The warranty covers defects in fabrication, materials or operation under normal conditions of use. The specific term and scope of each job or part are confirmed when we quote.</p> },
        { heading: "What the warranty does not cover", body: (
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Normal wear from use (seals, gaskets, consumables).</li>
            <li>Damage from incorrect installation, misuse or conditions outside the specification.</li>
            <li>Modifications or repairs done by unauthorized third parties.</li>
            <li>Damage from external events (overvoltage, humidity, corrosion that was not specified, impact).</li>
          </ul>
        ) },
        { heading: "How to make a claim", body: (
          <p>
            Call us at{" "}
            <a href={telHref(CONTACT.phone)} className="text-signal hover:underline">{CONTACT.phone}</a>
            {" "}or write to us on{" "}
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="text-signal hover:underline">WhatsApp</a>
            {" "}or at{" "}
            <a href={emailHref({ lang: "en" })} className="text-signal hover:underline">{CONTACT.email}</a>
            {" "}with a description of the job or the part, your invoice or purchase-order number, and a short description of the problem (a photo or video helps). An engineer reviews the case and confirms the next steps: replacement, repair or a claim with the manufacturer, as applicable.
          </p>
        ) },
        { heading: "Repair parts and consumables", body: <p>Seal kits, gaskets and other wear parts are meant for periodic maintenance and are not covered by warranty once they are installed.</p> },
      ]}
    />
  );
}
