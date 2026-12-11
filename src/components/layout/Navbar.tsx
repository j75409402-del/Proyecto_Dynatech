"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { NAV, SITE, CONTACT } from "@/lib/constants";
import { isEnglishPath, toEnglish } from "@/lib/i18n/paths";
import { gruposEn, solucionesEn } from "@/lib/i18n/lines-en";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { CallLink, WhatsAppOnlyLink } from "@/components/layout/PhoneLinks";
import { GRUPOS_SUMINISTRO, SOLUCIONES } from "@/lib/soluciones";
import { whatsappGeneral } from "@/lib/whatsapp";
import { SiteSearch } from "@/components/layout/SiteSearch";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/" || href === "/en") return pathname === href;
  return pathname.startsWith(href);
}

const SOLUCIONES_HREFS = ["/catalogo", ...SOLUCIONES.map((s) => `/${s.slug}`), ...NAV.cilindros.map((c) => c.href), ...NAV.especialidades.map((e) => e.href)];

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

  // Menú móvil: Escape lo cierra.
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        // Accesibilidad: el foco vuelve al botón que abrió el menú.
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

  // Desplegable: Escape, clic fuera, o 300 ms después de salir con el mouse.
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

  const english = isEnglishPath(pathname);
  const solutions = english ? solucionesEn() : SOLUCIONES;
  const groups = english ? gruposEn() : GRUPOS_SUMINISTRO;
  const hrefFor = (path: string) => (english ? toEnglish(path) : path);
  const cilindrosHref = hrefFor("/cilindros-neumaticos");
  const mainNav = english
    ? [
        { label: "Cylinders", short: "Cylinders", href: "/en/pneumatic-cylinders" },
        { label: "Services", short: "Services", href: "/en/services" },
        { label: "About", short: "About", href: "/en/about" },
        { label: "Contact", short: "Contact", href: "/en/contact" },
      ]
    : NAV.main;
  const tallerNav = english
    ? [
        { label: "Cylinder repair", href: "/en/services" },
        { label: "Custom pneumatic cylinders", href: "/en/pneumatic-cylinders" },
        { label: "Hydraulic cylinders", href: "/en/hydraulic-cylinders" },
        { label: "Industrial machine shop", href: "/en/industrial-machine-shop" },
      ]
    : NAV.cilindros;
  const specialtyNav = english
    ? [
        { label: "Pneumatic valves", href: "/en/pneumatic-valves" },
        { label: "Seals and components", href: "/en/seals-and-components" },
      ]
    : NAV.especialidades;
  const ctaLabel = english ? "Quote on WhatsApp" : NAV.cta.label;
  const quoteHref = english ? whatsappGeneral("en") : whatsappGeneral();
  const solutionHrefs = english
    ? ["/en/catalog", ...solutions.map((s) => hrefFor(`/${s.slug}`)), ...tallerNav.map((c) => c.href), ...specialtyNav.map((e) => e.href)]
    : SOLUCIONES_HREFS;
  const solucionesActive = solutionHrefs.some((h) => h !== cilindrosHref && h !== hrefFor("/servicios") && isActive(pathname, h));

  return (
    <header className="industrial-navbar sticky top-0 z-40 transition-all duration-300">
      <div className="hidden bg-surface py-2 text-white md:block">
        <div className="container-max flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xs">
          <span className="min-w-0 text-white/70">{CONTACT.locality}, {english ? "Dominican Republic · Industrial supply by quote and order" : "República Dominicana · Suministro industrial bajo cotización y pedido"}</span>
          <span className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1">
            <LanguageSwitch tone="dark" />
            <span aria-hidden="true" className="text-white/40">·</span>
            <WhatsAppOnlyLink locale={english ? "en" : "es"} className="-my-2 inline-flex min-h-10 items-center text-white/85 hover:text-white" />
            <span aria-hidden="true" className="text-white/40">·</span>
            <CallLink locale={english ? "en" : "es"} className="-my-2 inline-flex min-h-10 items-center font-mono text-white/85 hover:text-white" />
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
          {/* Brand */}
          <Link href={english ? "/en" : "/"} className="flex items-center gap-2.5 group [perspective:400px] shrink-0">
            {/* Logo oficial (17-nov-2026): símbolo + DYNATECH / INGENIERÍA SRL en una línea. */}
            <Image
              src="/brand/dynatech-lockup.png"
              alt={`${SITE.shortName} Ingeniería SRL`}
              width={1006}
              height={264}
              priority
              className="h-9 w-auto shrink-0 sm:h-10"
            />
          </Link>

          {/* Nav desktop */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label={english ? "Primary" : "Principal"}>
            <Link
              href={cilindrosHref}
              aria-current={isActive(pathname, cilindrosHref) ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center text-sm font-medium tracking-tight transition-colors whitespace-nowrap",
                isActive(pathname, cilindrosHref) ? "text-signal" : "text-steel-200 hover:text-signal",
              )}
            >
              {mainNav[0].label}
            </Link>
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
                  solucionesActive || menuOpen ? "text-signal" : "text-steel-200 hover:text-signal",
                )}
              >
                {english ? "Products" : "Productos"}
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", menuOpen && "rotate-180")} />
              </button>

              <div
                id="menu-soluciones"
                data-open={menuOpen}
                inert={!menuOpen}
                aria-hidden={!menuOpen}
              >
                <div className="mega mega-portal">
                  <div className="mega-cats">
                    {groups.map((g) => (
                      <div key={g.id}>
                        <div className="mega-label">{g.title}</div>
                        <ul className="mega-tiles">
                          {solutions.filter((s) => s.grupo === g.id).map((s) => (
                            <li key={s.slug}>
                              <Link href={hrefFor(`/${s.slug}`)} onClick={closeProducts} className={cn(isActive(pathname, hrefFor(`/${s.slug}`)) && "is-active")}>
                                <span className="mega-copy"><span>{s.name}</span><small>{s.short}</small></span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mega-aside">
                    <div className="mega-label">{english ? "Services" : "Servicios"}</div>
                    <ul>
                      {tallerNav.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={closeProducts}>
                            <span>{c.label}</span>
                          </Link>
                        </li>
                      ))}
                      {specialtyNav.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={closeProducts}>
                            <span>{c.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link href={hrefFor("/catalogo")} onClick={closeProducts}>
                      {english ? "View catalog" : "Ver catálogo"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link href={hrefFor("/aplicaciones")} onClick={closeProducts}>
                      {english ? "Applications" : "Aplicaciones"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {mainNav.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center text-sm font-medium tracking-tight transition-colors whitespace-nowrap",
                  isActive(pathname, item.href) ? "text-signal" : "text-steel-200 hover:text-signal",
                )}
              >
                <span className="xl:hidden">{item.short}</span>
                <span className="hidden xl:inline">{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <SiteSearch locale={english ? "en" : "es"} />
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap bg-signal px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-signal-hover xl:px-5"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {ctaLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Menú mobile / tablet */}
          <LanguageSwitch className="lg:hidden" />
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
      </div>

      {/* Panel mobile */}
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
          <div className="mb-3"><SiteSearch locale={english ? "en" : "es"} onNavigate={() => setOpen(false)} /></div>
          {/* CTA primero: visible sin desplazarse dentro del menú. */}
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
          <div className="eyebrow mt-4 mb-1">{english ? "Fabrication, repair and machine shop" : "Fabricación, reparación y mecanizado"}</div>
          {tallerNav.map((item) => (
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
          <div className="eyebrow mt-5 mb-1">{english ? "Pneumatic components" : "Componentes neumáticos"}</div>
          {specialtyNav.map((item) => (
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
          <div className="eyebrow mt-5 mb-1">{english ? "Industrial supply" : "Suministro industrial"}</div>
          <Link
            href={hrefFor("/catalogo")}
            onClick={() => setOpen(false)}
            aria-current={isActive(pathname, hrefFor("/catalogo")) ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center border-b border-black/5 text-sm font-medium",
              isActive(pathname, hrefFor("/catalogo")) ? "text-signal" : "text-steel-200 hover:text-signal",
            )}
          >
            {english ? "Full catalog" : "Catálogo completo"}
          </Link>
          {solutions.map((s) => (
            <Link
              key={s.slug}
              href={hrefFor(`/${s.slug}`)}
              onClick={() => setOpen(false)}
              aria-current={isActive(pathname, hrefFor(`/${s.slug}`)) ? "page" : undefined}
              className={cn(
                "flex min-h-12 items-center gap-3 border-b border-black/5 text-sm font-medium",
                isActive(pathname, hrefFor(`/${s.slug}`)) ? "text-signal" : "text-steel-200 hover:text-signal",
              )}
            >
              <span className="relative h-10 w-10 shrink-0 overflow-hidden border border-black/10">
                <Image src={s.image} alt="" fill sizes="40px" className="object-cover" />
              </span>
              <span>{s.name}<small className="mt-0.5 block text-xs font-normal text-steel-400">{s.short}</small></span>
            </Link>
          ))}
          <div className="eyebrow mt-5 mb-1">{english ? "Company" : "Empresa"}</div>
          {mainNav.slice(2).map((item) => (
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
          <WhatsAppOnlyLink locale={english ? "en" : "es"} className="mt-5 flex min-h-11 items-center text-sm text-steel-400 hover:text-signal" />
          <CallLink locale={english ? "en" : "es"} className="flex min-h-11 items-center text-sm text-steel-400 hover:text-signal" />
        </nav>
      </div>
    </header>
  );
}
