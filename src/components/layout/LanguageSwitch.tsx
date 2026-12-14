"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isEnglishPath, toEnglish, toSpanish } from "@/lib/i18n/paths";
import { cn } from "@/lib/utils";

/** ES | EN. Each side links to the same page in the other language. */
export function LanguageSwitch({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const pathname = usePathname() || "/";
  const english = isEnglishPath(pathname);
  const idle = tone === "dark" ? "text-white/70 hover:text-white" : "text-steel-400 hover:text-signal";
  const current = tone === "dark" ? "text-white" : "text-signal";
  return (
    <nav aria-label={english ? "Language" : "Idioma"} className={cn("flex items-center gap-1 font-mono text-xs tracking-[0.14em]", className)}>
      <Link href={toSpanish(pathname)} hrefLang="es-DO" lang="es-DO" aria-current={english ? undefined : "page"} className={cn("inline-flex min-h-11 items-center px-0.5", english ? idle : current)}>ES</Link>
      <span aria-hidden="true" className={tone === "dark" ? "text-white/35" : "text-steel-600"}>|</span>
      <Link href={toEnglish(pathname)} hrefLang="en" lang="en" aria-current={english ? "page" : undefined} className={cn("inline-flex min-h-11 items-center px-0.5", english ? current : idle)}>EN</Link>
    </nav>
  );
}
