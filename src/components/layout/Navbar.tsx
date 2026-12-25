"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { NAV, SITE, CONTACT, emailHref } from "@/lib/constants";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { PhoneAndWhatsApp } from "@/components/layout/PhoneLinks";
import { PRIMARY_LINES, SECONDARY_NAV } from "@/lib/line-links";
import { PRIMARY_LINES_EN, SECONDARY_NAV_EN } from "@/lib/i18n/nav-en";
import { isEnglishPath } from "@/lib/i18n/paths";
import { whatsappGeneral } from "@/lib/whatsapp";
import { SiteSearch } from "@/components/layout/SiteSearch";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/" || href === "/en") return pathname === href;
  return pathname.startsWith(href);
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const productButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);
  const pinned = useRef(false);
  const focusPanel = useRef(false);
  const english = isEnglishPath(pathname);
  const primary = english ? PRIMARY_LINES_EN : PRIMARY_LINES;
  const secondary = english ? SECONDARY_NAV_EN : SECONDARY_NAV;
  const otrasActive = secondary.some((item) => isActive(pathname, item.href));
  const ctaLabel = english ? "Quote on WhatsApp" : NAV.cta.label;
  const quoteHref = english ? whatsappGeneral("en") : whatsappGeneral();
  const locale = english ? "en" as const : "es" as const;

  function clearClose() {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }
  function openProducts() {
    clearClose();
    setMenuOpen(true);
  }
  function scheduleClose() {
    clearClose();
    closeTimer.current = window.setTimeout(() => {
      if (!pinned.current) setMenuOpen(false);
    }, 300);
  }
  function closeProducts() {
    clearClose();
    pinned.current = false;
    setMenuOpen(false);
  }
  function toggleProducts() {
    clearClose();
    setMenuOpen((isOpen) => {
      if (isOpen && pinned.current) {
        pinned.current = false;
        return false;
      }
      pinned.current = true;
      return true;
    });
  }

  useEffect(() => {
    function placeMenu() {
      const header = menuRef.current?.closest("header");
      if (!header || !menuRef.current) return;
      menuRef.current.style.setProperty("--menu-top", `${Math.round(header.getBoundingClientRect().bottom)}px`);
    }
    function onScroll() {
      setScrolled(window.scrollY > 12);
      placeMenu();
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", placeMenu);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", placeMenu);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
  }, []);

  useEffect(() => {
    if (!menuOpen || !focusPanel.current) return;
    focusPanel.current = false;
    menuRef.current?.querySelector<HTMLAnchorElement>("#menu-soluciones a")?.focus();
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
      pinned.current = false;
      setMenuOpen(false);
      productButtonRef.current?.focus();
    }
    function onClick(e: MouseEvent) {
      if (!menuRef.current || menuRef.current.contains(e.target as Node)) return;
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
      pinned.current = false;
      setMenuOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen]);

  return (
    <header className="industrial-navbar sticky top-0 z-40 transition-all duration-300">
      <div className="hidden bg-[#0F172A] py-2 text-white md:block">
        <div className="container-max nav-utility flex items-center justify-between gap-x-4 text-xs">
          <span className="flex min-w-0 items-center gap-x-5 text-slate-300">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              {english ? "Mon–Fri 8:00 AM–4:00 PM · Sat 8:00 AM–12:00 PM" : "Lun–Vie 8:00 AM–4:00 PM · Sáb 8:00 AM–12:00 PM"}
            </span>
            <span className="nav-utility-place whitespace-nowrap">{CONTACT.locality}, RD</span>
          </span>
          <span className="flex items-center justify-end gap-x-4">
            <a href={emailHref(english ? { lang: "en" } : undefined)} className="whitespace-nowrap text-slate-300 hover:text-white">{CONTACT.email}</a>
            <PhoneAndWhatsApp locale={locale} className="-my-2 font-semibold text-white [&_a]:inline-flex [&_a]:min-h-10 [&_a]:items-center [&_a]:hover:text-white" />
          </span>
        </div>
      </div>
      <div
        className={cn(
          "border-b border-black/10 bg-carbon transition-shadow duration-300",
          scrolled && "shadow-[0_8px_30px_-16px_rgba(0,0,0,0.15)]",
        )}
      >
        <div
          className={cn(
            "container-max flex items-center justify-between gap-6 transition-[height] duration-300",
            scrolled ? "h-16" : "h-[72px]",
          )}
        >
          <Link href={english ? "/en" : "/"} className="flex items-center gap-2.5 group [perspective:400px] shrink-0">
            <Image
              src="/brand/dynatech-lockup.png"
              alt={`${SITE.shortName} Ingeniería SRL`}
              width={1006}
              height={264}
              priority
              className="h-9 w-auto shrink-0 sm:h-10"
            />
          </Link>

          <div className="ml-auto hidden lg:flex items-center gap-3 shrink-0">
            <div
              ref={menuRef}
              className="product-menu"
              onMouseEnter={openProducts}
              onMouseLeave={scheduleClose}
            >
              <button
                ref={productButtonRef}
                type="button"
                onClick={toggleProducts}
                onKeyDown={(e) => {
                  if (e.key !== "ArrowDown") return;
                  e.preventDefault();
                  pinned.current = true;
                  focusPanel.current = true;
                  openProducts();
                }}
                aria-expanded={menuOpen}
                aria-haspopup="true"
                aria-controls="menu-soluciones"
                className={cn(
                  "flex min-h-11 items-center gap-1.5 text-sm font-medium tracking-tight transition-colors whitespace-nowrap",
                  otrasActive || menuOpen ? "text-signal" : "text-steel-200 hover:text-signal",
                )}
              >
                {english ? "Other lines" : "Otras líneas"}
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", menuOpen && "rotate-180")} />
              </button>

              <div
                id="menu-soluciones"
                data-open={menuOpen}
                inert={!menuOpen}
                aria-hidden={!menuOpen}
              >
                <div className="mega line-more">
                  <ul>
                    {secondary.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} onClick={closeProducts} className={cn(isActive(pathname, item.href) && "is-active")}>
                          {item.label}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href={english ? "/en/applications" : "/aplicaciones"} onClick={closeProducts}>{english ? "Applications" : "Aplicaciones"}</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <SiteSearch locale={locale} />
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener"
              className="hc-nav-cta inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap bg-signal px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-signal-hover xl:px-5"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {ctaLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <LanguageSwitch className="xl:hidden" />
          <button
            ref={menuButtonRef}
            className="lg:hidden grid h-11 w-11 place-items-center text-surface -mr-2"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? (english ? "Close menu" : "Cerrar menú") : (english ? "Open menu" : "Abrir menú")}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        <nav className="line-nav hidden border-t border-black/10 lg:block" aria-label={english ? "Primary" : "Principal"}>
          <ul className="container-max">
            <li>
              <Link
                href={english ? "/en" : "/"}
                aria-current={isActive(pathname, english ? "/en" : "/") ? "page" : undefined}
                className={cn(isActive(pathname, english ? "/en" : "/") && "is-active")}
              >
                {english ? "Home" : "Inicio"}
              </Link>
            </li>
            {primary.map((line) => (
              <li key={line.href}>
                <Link
                  href={line.href}
                  aria-current={isActive(pathname, line.href) ? "page" : undefined}
                  className={cn(isActive(pathname, line.href) && "is-active")}
                >
                  {line.label}
                </Link>
              </li>
            ))}
            <li className="ml-auto max-xl:hidden"><LanguageSwitch /></li>
          </ul>
        </nav>
      </div>

      <div
        id="mobile-navigation"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "lg:hidden overflow-hidden bg-carbon transition-[max-height,opacity] duration-300 ease-out border-b border-black/10",
          open ? "max-h-[48rem] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="container-max pb-6 flex flex-col max-h-[calc(100svh-4.5rem)] overflow-y-auto overscroll-contain" aria-label={english ? "Mobile menu" : "Menú móvil"}>
          <div className="mb-3"><SiteSearch locale={locale} onNavigate={() => setOpen(false)} /></div>
          <a
            href={quoteHref}
            target="_blank"
            rel="noopener"
            onClick={() => setOpen(false)}
            className="sticky top-0 z-10 -mx-4 mb-2 flex min-h-14 items-center justify-center gap-2 bg-signal px-4 text-sm font-medium text-white transition-colors hover:bg-signal-hover sm:-mx-6"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </a>
          <p className="mb-2 text-center text-sm text-steel-400">{english ? "You can start with a photo of the part or its nameplate." : "Puedes empezar con una foto de la pieza o de su placa."}</p>
          <div className="eyebrow mt-4 mb-1">{english ? "Lines" : "Líneas"}</div>
          {primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center border-b border-black/5 py-2 text-sm font-medium leading-snug",
                isActive(pathname, item.href) ? "text-signal" : "text-steel-200 hover:text-signal",
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="eyebrow mt-5 mb-1">{english ? "Other pages" : "Otras páginas"}</div>
          {secondary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center border-b border-black/5 text-sm font-medium",
                isActive(pathname, item.href) ? "text-signal" : "text-steel-200 hover:text-signal",
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={english ? "/en/applications" : "/aplicaciones"}
            onClick={() => setOpen(false)}
            className="flex min-h-11 items-center border-b border-black/5 text-sm font-medium text-steel-200 hover:text-signal"
          >
            {english ? "Applications" : "Aplicaciones"}
          </Link>
          <PhoneAndWhatsApp locale={locale} className="mt-5 text-sm text-steel-400 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:hover:text-signal" />
        </nav>
      </div>
    </header>
  );
}
