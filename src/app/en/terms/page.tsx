import type { Metadata } from "next";
import { englishMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/LegalPage";
import { CONTACT, SITE, emailHref } from "@/lib/constants";

export const metadata: Metadata = englishMetadata(
  "Terms and conditions",
  "Terms of use of the website and of the quoting process of Dynatech Ingeniería SRL.",
  "/terminos",
);

export default function Page() {
  return (
    <LegalPage
      locale="en"
      updatedLabel="Last updated:"
      eyebrow="Legal"
      title="Terms and conditions"
      updated="July 2026"
      intro={`This is a general reference document. If your company needs a version reviewed by legal counsel, contact us and we will update it. By using ${SITE.url} you accept the following terms.`}
      sections={[
        { heading: "Purpose of the site", body: <p>{SITE.name} SRL (RNC {SITE.rnc}) supplies industrial solutions (pneumatics, electrical control, sensors, instrumentation and electric heating elements) and fabricates, repairs and rebuilds pneumatic cylinders in the Dominican Republic. This site is a channel for quote requests. It does not process payments or online sales, and it does not publish prices. Every job is confirmed in writing in a quote.</p> },
        { heading: "Quote requests", body: <p>Sending a quote request, with or without attachments, does not create any obligation to buy or to sell. The job is confirmed only when both parties agree on price, quantity, delivery time and terms.</p> },
        { heading: "Accuracy of information", body: <p>We work to keep descriptions, specifications and images accurate. Manufacturer specifications can still change without notice. If you have a technical question before you buy, confirm it with our team.</p> },
        { heading: "Intellectual property", body: <p>The content of this site (text, brand, logo, design) belongs to {SITE.name} SRL or is used under license. Any third-party mark that might be mentioned belongs to its manufacturer and is cited only for information, without implying any official commercial relationship.</p> },
        { heading: "Acceptable use", body: <p>You may not use this site for unlawful purposes, mass-extract its content (scraping) without permission, or try to compromise its security or availability.</p> },
        { heading: "Limitation of liability", body: <p>{SITE.name} SRL is not liable for indirect damages arising from use of the website. Our liability for confirmed orders is governed by the commercial terms agreed in each quote or invoice.</p> },
        { heading: "Governing law", body: <p>These terms are governed by the laws of the Dominican Republic.</p> },
        { heading: "Contact", body: <p>Questions about these terms: <a href={emailHref({ lang: "en" })} className="text-signal hover:underline">{CONTACT.email}</a>.</p> },
      ]}
    />
  );
}
