import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { QUOTE_WHATSAPP_EN } from "@/lib/i18n/copy";
import { solucionesEn } from "@/lib/i18n/lines-en";
import { toEnglish } from "@/lib/i18n/paths";
import { whatsappGeneral } from "@/lib/whatsapp";

export default function EnglishNotFound() {
  return (
    <section className="container-max py-20 sm:py-28">
      <div className="max-w-2xl">
        <div className="eyebrow mb-3">Error 404</div>
        <h1 className="font-display text-display-lg text-surface mb-4">This page does not exist.</h1>
        <p className="text-lg text-steel-300 mb-8">The link may be old. Choose a line, or send your request directly.</p>
        <div className="flex flex-wrap gap-3 mb-12">
          <a href={whatsappGeneral("en")} target="_blank" rel="noopener" className="btn-primary">{QUOTE_WHATSAPP_EN}<ArrowRight className="h-4 w-4" /></a>
          <Link href="/en" className="btn-secondary">Back to home</Link>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-black/5 border border-black/5">
          {[...solucionesEn().map((s) => ({ href: toEnglish(`/${s.slug}`), label: s.name })), { href: "/en/pneumatic-cylinders", label: "Pneumatic cylinders" }].map((l) => (
            <li key={l.href}><Link href={l.href} className="block bg-carbon hover:bg-carbon-800 px-5 py-4 text-sm font-medium text-surface hover:text-signal transition-colors">{l.label}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
