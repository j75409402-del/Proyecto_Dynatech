"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { LINEA_CILINDROS } from "@/lib/constants";
import { ENVIO_PAIS } from "@/lib/entrega";
import { ENVIO_PAIS_EN, QUOTE_WHATSAPP_EN } from "@/lib/i18n/copy";
import { whatsappGeneral } from "@/lib/whatsapp";

/**
 * Carrusel de líneas de la portada. La primera foto va con priority; el resto, lazy.
 * Avanza solo si el botón dice «Pausar». El puntero o el foco encima no lo frenan:
 * si lo hicieran, el botón seguiría en «Pausar» y las diapositivas no se moverían.
 * Sin avance automático si el sistema pide reducir movimiento.
 * Fotos de las diapositivas sin marcas ni texto. El manómetro va centrado para que la carátula
 * no se corte ni a 390 px ni a 1280 px.
 */
const SLIDES = [
  {
    href: "/cilindros-neumaticos",
    title: LINEA_CILINDROS,
    text: "Fabricación, reparación y reconstrucción.",
    cta: "Ver cilindros",
    image: "/banners/cilindros-taller-wide.webp",
    alt: "Cilindro neumático con sus componentes sobre el banco",
    position: "50% 42%",
  },
  {
    href: "/sensores",
    title: "Sensores",
    text: "Inductivos, capacitivos, fotoeléctricos y de presión.",
    cta: "Ver sensores",
    image: "/banners/sensores-capacitivo-banner.webp",
    alt: "Sensor capacitivo de cara plástica, sensor fotoeléctrico e inductivo, sin marcas",
    position: "50% 55%",
  },
  {
    href: "/control-electrico",
    title: "Control eléctrico",
    text: "Breakers, contactores, relés y protecciones.",
    cta: "Ver control eléctrico",
    image: "/banners/control-breakers-contactores.webp",
    alt: "Breakers termomagnéticos junto a contactores y un relé, sin marcas",
    position: "50% 55%",
  },
  {
    href: "/resistencias-electricas",
    title: "Resistencias eléctricas",
    text: "Cartucho, termocuplas y RTD.",
    cta: "Ver resistencias",
    image: "/banners/resistencias-electricas-industriales.webp",
    alt: "Resistencias de cartucho, termocupla y resistencia con brida sobre un banco",
    position: "50% 55%",
  },
  {
    href: "/neumatica",
    title: "Neumática",
    text: "Válvulas, unidades FRL, mangueras y fittings.",
    cta: "Ver neumática",
    image: "/banners/neumatica-mangueras-fittings.webp",
    alt: "Mangueras neumáticas, fittings, válvulas y unidad FRL sobre un banco de metal",
    position: "50% 55%",
  },
  {
    href: "/instrumentacion",
    title: "Instrumentación",
    text: "Manómetros con y sin glicerina, termómetros y medidores.",
    cta: "Ver instrumentación",
    image: "/banners/instrumentacion-manometros.webp",
    alt: "Manómetro seco, manómetro con glicerina y termómetro, con las carátulas completas y sin marcas",
    position: "50% 50%",
  },
] as const;

const SLIDES_EN = [
  { href: "/en/pneumatics", title: "Pneumatics", text: "Valves, FRL units, hose and fittings.", cta: "View pneumatics", image: SLIDES[0].image, alt: "Pneumatic hose, fittings, valves and an FRL unit on a metal bench", position: "50% 55%" },
  { href: "/en/electrical-control", title: "Electrical control", text: "Breakers, contactors, relays and protection.", cta: "View electrical control", image: SLIDES[1].image, alt: "Thermal-magnetic breakers next to contactors and a relay, no brand names", position: "50% 55%" },
  { href: "/en/sensors", title: "Sensors", text: "Inductive, capacitive, photoelectric and pressure.", cta: "View sensors", image: SLIDES[2].image, alt: "Capacitive sensor with a plastic face, photoelectric and inductive sensors, no brand names", position: "50% 55%" },
  { href: "/en/instrumentation", title: "Instrumentation", text: "Dry and glycerin-filled gauges, thermometers and meters.", cta: "View instrumentation", image: SLIDES[3].image, alt: "Dry gauge, glycerin-filled gauge and thermometer, full dials, no brand names", position: "50% 50%" },
  { href: "/en/electric-heating-elements", title: "Electric heating elements", text: "Cartridge heaters, thermocouples and RTDs.", cta: "View heating elements", image: SLIDES[4].image, alt: "Cartridge heaters, a thermocouple and a flanged heater on a bench", position: "50% 55%" },
  { href: "/en/pneumatic-cylinders", title: "Pneumatic cylinders", text: "Standard supply, plus fabrication, repair and rebuilds.", cta: "View cylinders", image: SLIDES[5].image, alt: "Pneumatic cylinder with its components on the bench", position: "50% 42%" },
] as const;

const DELAY = 6500;

export function CategoryCarousel({ locale = "es" }: { locale?: "es" | "en" }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const programmatic = useRef(false);
  const settleTimer = useRef<number | null>(null);
  const reducedRef = useRef(false);
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      reducedRef.current = mq.matches;
      setReduced(mq.matches);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const root = trackRef.current;
    if (!root) return;
    const slides = [...root.querySelectorAll<HTMLElement>("[data-slide]")];
    const observer = new IntersectionObserver(
      (entries) => {
        if (programmatic.current) return;
        const hit = entries
          .filter((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.6)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!hit) return;
        const next = Number((hit.target as HTMLElement).dataset.slide);
        if (Number.isNaN(next) || next === indexRef.current) return;
        indexRef.current = next;
        setIndex(next);
      },
      { root, threshold: [0.6, 0.8] },
    );
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, []);

  function goTo(next: number) {
    const el = trackRef.current;
    const i = (next + SLIDES.length) % SLIDES.length;
    indexRef.current = i;
    setIndex(i);
    if (!el) return;
    programmatic.current = true;
    el.scrollTo({
      left: i * el.clientWidth,
      behavior: reducedRef.current ? "auto" : "smooth",
    });
    if (settleTimer.current) window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      programmatic.current = false;
    }, reducedRef.current ? 40 : 720);
  }

  const goToRef = useRef<(next: number) => void>(() => {});
  useEffect(() => {
    goToRef.current = goTo;
  });

  useEffect(() => {
    if (reduced || held) return;
    const id = window.setInterval(() => goToRef.current(indexRef.current + 1), DELAY);
    return () => window.clearInterval(id);
  }, [reduced, held]);

  const english = locale === "en";
  const slides = english ? SLIDES_EN : SLIDES;
  const slide = slides[index];

  return (
    <section
      className="home-banner"
      aria-roledescription={english ? "carousel" : "carrusel"}
      aria-label={english ? "Industrial lines" : "Líneas industriales"}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          goTo(indexRef.current + 1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          goTo(indexRef.current - 1);
        }
      }}
    >
      <div className="home-banner-bar" aria-hidden="true" />
      <div className="home-banner-grid">
        <div className="home-banner-photo">
          <div ref={trackRef} className="home-banner-track">
            {slides.map((item, i) => (
              <div
                key={item.href}
                className="home-banner-slide"
                data-slide={i}
                aria-hidden={i === index ? undefined : true}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, calc(100vw - 480px)"
                  quality={85}
                  className="object-cover"
                  style={{ objectPosition: item.position }}
                  {...(i === 0
                    ? { priority: true, fetchPriority: "high" as const }
                    : { loading: "lazy" as const, fetchPriority: "low" as const })}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="home-banner-copy">
          <p className="ta-eyebrow">Dynatech · Santo Domingo</p>
          <h1 id="home-hero-title">
            {english ? "Industrial supplier in the Dominican Republic" : "Proveedor industrial en República Dominicana"}
            {(slide.href === "/cilindros-neumaticos" || slide.href === "/en/pneumatic-cylinders") && <span>{english ? "Pneumatic cylinders" : "Cilindros neumáticos"}</span>}
          </h1>
          <div className="home-banner-live" aria-live="polite" aria-atomic="true">
            <Link href={slide.href} className="home-banner-title">{slide.title}</Link>
            <p className="home-banner-text">{slide.text}</p>
          </div>
          <div className="home-banner-actions" data-fab-hide="">
            <a href={whatsappGeneral(english ? "en" : undefined)} target="_blank" rel="noopener" className="ta-btn-red">
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              {english ? QUOTE_WHATSAPP_EN : "Cotizar por WhatsApp"}
            </a>
            <Link href={slide.href} className="ta-btn-line">{slide.cta}</Link>
          </div>
          <p className="home-banner-note">{english ? ENVIO_PAIS_EN : ENVIO_PAIS}</p>
          <div className="home-banner-controls">
            <button type="button" className="home-banner-arrow" aria-label={english ? "Previous" : "Anterior"} onClick={() => goTo(index - 1)}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="home-banner-dots" role="group" aria-label={english ? "Slides" : "Diapositivas"}>
              {slides.map((item, i) => (
                <button
                  key={item.href}
                  type="button"
                  aria-label={item.title}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <button type="button" className="home-banner-arrow" aria-label={english ? "Next" : "Siguiente"} onClick={() => goTo(index + 1)}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            {!reduced && (
              <button
                type="button"
                className="home-banner-pause"
                aria-pressed={held}
                onClick={() => setHeld((value) => !value)}
              >
                {held ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
                {held ? (english ? "Resume" : "Reanudar") : (english ? "Pause" : "Pausar")}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
