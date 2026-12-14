import type { Metadata } from "next";
import { englishMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/LegalPage";
import { CONTACT, SITE, emailHref } from "@/lib/constants";

export const metadata: Metadata = englishMetadata(
  "Privacy policy",
  "How Dynatech Ingeniería SRL collects, uses and protects the data you share on this site.",
  "/privacidad",
);

export default function Page() {
  return (
    <LegalPage
      locale="en"
      updatedLabel="Last updated:"
      eyebrow="Legal"
      title="Privacy policy"
      updated="December 2026"
      intro={`This is a general reference document. If your company needs a version reviewed by legal counsel, contact us and we will update it. At Dynatech Ingeniería SRL ("Dynatech", "we") we respect the privacy of people who visit ${SITE.url} and use our quote and contact forms.`}
      sections={[
        {
          heading: "What information we collect",
          body: (
            <p>
              When you complete the quote form, the contact form or write to us on WhatsApp, we collect the data you provide voluntarily: name, company, RNC, email, phone, city, the details of the work you need and the files you attach (drawings or photos), which we use only to quote. We do not request or store card or financial information through the site.
            </p>
          ),
        },
        {
          heading: "What we use your data for",
          body: (
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To answer your quote request or question.</li>
              <li>To coordinate delivery and invoicing of confirmed orders.</li>
              <li>To contact you about the status of your request (by email or WhatsApp).</li>
              <li>To improve our customer service.</li>
            </ul>
          ),
        },
        {
          heading: "Who we share your information with",
          body: (
            <p>
              We do not sell or rent your data. We share it only when it is needed to fulfill your request (for example, with carriers to arrange a delivery) or when the law requires it.
            </p>
          ),
        },
        {
          heading: "How long we keep your data",
          body: (
            <p>
              We keep quote and order information while there is an active commercial relationship or while we need it for accounting or tax reasons. You can ask us to delete your contact data at any time, except information we are legally required to keep.
            </p>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <p>
              You can ask us at any time to access, correct or delete your personal data by writing to{" "}
              <a href={emailHref({ lang: "en" })} className="text-signal hover:underline">{CONTACT.email}</a>.
            </p>
          ),
        },
        {
          heading: "Cookies and analytics",
          body: (
            <p>
              We use Umami Cloud to measure visits, pages viewed and actions such as clicks on WhatsApp, phone, email or submitted requests. This measurement does not use analytics cookies or cross-site tracking. We do not send names, emails, phone numbers, messages, attachments or form contents to the dashboard. We also use Google Analytics, from Google, to see how many people visit the site and how many write to us on WhatsApp or email. We do not collect your name, your phone number or what you write in the messages. If you reject analytics or your browser has Do Not Track on, nothing is sent. The click that opens the WhatsApp quote can also be stored in our database: the source page, the campaign (utm_source, utm_medium and utm_campaign), the referring page without parameters and the first characters of the browser. We do not store the IP address, the WhatsApp message or contact details. If we turn on Vercel Web Analytics, it counts page views and the whatsapp_click event with the same rule: no analytics cookies and no personal data. Umami processes technical browsing data to provide statistics; the service is hosted in the United States and this plan keeps the statistics for six months. Vercel also processes that measurement in the United States when the dashboard is active. We do not enable advertising or session recordings. We respect the browser Do Not Track signal and a previous analytics rejection. Technical cookies required for the site to work are separate. You can read the <a href="https://umami.is/privacy" className="text-signal hover:underline">Umami privacy policy</a>.
            </p>
          ),
        },
        {
          heading: "Changes to this policy",
          body: (
            <p>We may update this policy from time to time. The &quot;last updated&quot; date at the top of this page shows the current version.</p>
          ),
        },
      ]}
    />
  );
}
