"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/lib/constants";
import { ANALYTICS_CONSENT_KEY, GA_MEASUREMENT_ID, gaDisableKey } from "@/lib/ga4";
import { leadClickMethod, type LeadMethod } from "@/lib/lead-clicks";

type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: Gtag;
};

function analyticsWindow() {
  return window as unknown as AnalyticsWindow;
}

/** El script de layout ya lo deja en true si hay DNT, rechazo previo o /admin. */
export function gaCollectionOff() {
  if (window.location.pathname.startsWith("/admin")) return true;
  const flag = (window as unknown as Record<string, boolean>)[gaDisableKey()];
  if (flag) return true;
  if (navigator.doNotTrack === "1") return true;
  try {
    return localStorage.getItem(ANALYTICS_CONSENT_KEY) === "rejected";
  } catch {
    return false;
  }
}

function gtagReady(): Gtag | null {
  if (gaCollectionOff()) return null;
  const target = analyticsWindow();
  if (typeof target.gtag === "function") return target.gtag;
  target.dataLayer = target.dataLayer ?? [];
  // Misma cola que el snippet oficial: gtag.js lee un objeto arguments.
  // eslint-disable-next-line prefer-rest-params
  const gtag: Gtag = function () { target.dataLayer!.push(arguments); };
  target.gtag = gtag;
  return gtag;
}

function pageLocation(pathname: string) {
  return window.location.origin + pathname;
}

export function sendPageView(pathname: string) {
  const gtag = gtagReady();
  if (!gtag || pathname.startsWith("/admin")) return;
  gtag("event", "page_view", {
    send_to: GA_MEASUREMENT_ID,
    page_path: pathname,
    page_location: pageLocation(pathname),
    page_title: document.title,
  });
}

export function sendGenerateLead(method: LeadMethod, pathname: string) {
  const gtag = gtagReady();
  if (!gtag || pathname.startsWith("/admin")) return;
  gtag("event", "generate_lead", {
    send_to: GA_MEASUREMENT_ID,
    method,
    page_path: pathname,
    page_location: pageLocation(pathname),
  });
}

function leadIds() {
  return { whatsappDigits: CONTACT.whatsapp, callDigits: CONTACT.phone.replace(/\D/g, ""), email: CONTACT.email };
}

/**
 * Delegación en document: cubre los enlaces que ya están y los que se agreguen
 * después (menú, panel de correo, éxito de un formulario). No lee el href para
 * mandarlo a GA4: solo method y la ruta, sin query.
 */
export function GoogleAnalytics() {
  const pathname = usePathname();
  const firstView = useRef(true);

  useEffect(() => {
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    sendPageView(pathname);
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.type === "auxclick" && event.button !== 1) return;
      const node = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(node instanceof HTMLAnchorElement)) return;
      const method = leadClickMethod(node.href, window.location.href, leadIds());
      if (!method) return;
      sendGenerateLead(method, window.location.pathname);
    }
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}
