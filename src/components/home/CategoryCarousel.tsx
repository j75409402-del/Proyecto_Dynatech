"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ENVIO_PAIS } from "@/lib/entrega";
import { whatsappGeneral } from "@/lib/whatsapp";

/**
 * Carrusel de líneas de la portada. La primera foto va con priority; el resto, lazy.
 * Sin avance automático si el sistema pide reducir movimiento. Pausa con el ratón o el foco.
 * Control eléctrico usa la foto de estudio sin marcas: no hay un banner ancho de componentes
 * que sirva (el ancho de esa línea muestra un tablero armado y el póster trae marcas de terceros).
 */
const SLIDES = [
  {
    href: "/neumatica",
    title: "Neumática",
    text: "Válvulas, unidades FRL, conexiones y mangueras.",
    cta: "Ver neumática",
    image: "/banners/neumatica-industrial.webp",
    alt: "Válvulas neumáticas, unidad FRL y cilindros sobre un banco de metal",
    position: "50% 55%",
  },
  {
    href: "/control-electrico",
    title: "Control eléctrico",
    text: "Contactores, relés y protecciones.",
    cta: "Ver control eléctrico",
    image: "/studio/linea-control.jpg",
    alt: "Contactores, breaker y pulsadores, sin marcas",
    position: "50% 46%",
  },
  {
    href: "/sensores",
    title: "Sensores",
    text: "Inductivos, capacitivos, fotoeléctricos y de presión.",
    cta: "Ver sensores",
    image: "/banners/sensores-fotoceldas.webp",
    alt: "Sensores fotoeléctricos enfrentados en una banda de rodillos",
    position: "50% 50%",
  },
  {
    href: "/instrumentacion",
    title: "Instrumentación",
    text: "Presión y temperatura.",
    cta: "Ver instrumentación",
    image: "/banners/instrumentacion-procesos.webp",
    alt: "Manómetro, sonda de temperatura y transmisor en una tubería de proceso",
    position: "42% 50%",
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
    href: "/cilindros-neumaticos",
    title: "Cilindros neumáticos",
    text: "Fabricación, reparación y reconstrucción.",
    cta: "Ver cilindros",
    image: "/banners/cilindros-taller-wide.webp",
    alt: "Cilindro neumático con sus componentes sobre el banco",
    position: "50% 42%",
  },
] as const;

const DELAY = 6500;

export function CategoryCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const programmatic = useRef(false);
  const settleTimer = useRef<number | null>(null);
  const reducedRef = useRef(false);
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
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
    if (reduced || hover || focus || held) return;
    const id = window.setInterval(() => goToRef.current(indexRef.current + 1), DELAY);
    return () => window.clearInterval(id);
  }, [reduced, hover, focus, held]);

  const slide = SLIDES[index];

  return (
    <section
      className="home-banner"
      aria-roledescription="carrusel"
      aria-label="Líneas industriales"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setFocus(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocus(false);
      }}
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
            {SLIDES.map((item, i) => (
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
                  sizes="(max-width: 767px) 100vw, 62vw"
                  quality={75}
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
            Proveedor industrial en República Dominicana
            <span>Cilindros neumáticos</span>
          </h1>
          <div className="home-banner-live" aria-live="polite" aria-atomic="true">
            <p className="home-banner-title">{slide.title}</p>
            <p className="home-banner-text">{slide.text}</p>
          </div>
          <div className="home-banner-actions" data-fab-hide="">
            <a href={whatsappGeneral()} target="_blank" rel="noopener" className="ta-btn-red">
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Cotizar por WhatsApp
            </a>
            <Link href={slide.href} className="ta-btn-line">{slide.cta}</Link>
          </div>
          <p className="home-banner-note">{ENVIO_PAIS}</p>
          <div className="home-banner-controls">
            <button type="button" className="home-banner-arrow" aria-label="Anterior" onClick={() => goTo(index - 1)}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="home-banner-dots" role="group" aria-label="Diapositivas">
              {SLIDES.map((item, i) => (
                <button
                  key={item.href}
                  type="button"
                  aria-label={item.title}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <button type="button" className="home-banner-arrow" aria-label="Siguiente" onClick={() => goTo(index + 1)}>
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
                {held ? "Reanudar" : "Pausar"}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
