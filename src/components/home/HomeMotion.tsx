"use client";

import { useLayoutEffect } from "react";

/**
 * Entrada ligera de la portada. El HTML inicial se ve completo: solo se marcan
 * como pendientes los bloques bajo el pliegue, y un temporizador los muestra
 * si el observador no dispara. Con prefers-reduced-motion no se anima nada.
 */
export function HomeMotion() {
  useLayoutEffect(() => {
    const roots = [...document.querySelectorAll(".home-corp, .home-lower")];
    if (roots.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = roots.flatMap((root) => [...root.querySelectorAll<HTMLElement>("[data-hc-reveal]")]);
    const reveal = (node: HTMLElement) => {
      node.classList.remove("is-pending");
      node.classList.add("is-in");
      const settle = () => {
        node.classList.add("is-settled");
        node.removeEventListener("animationend", settle);
      };
      node.addEventListener("animationend", settle);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );

    for (const node of nodes) {
      const top = node.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.92) reveal(node);
      else {
        node.classList.add("is-pending");
        observer.observe(node);
      }
    }

    const fallback = window.setTimeout(() => nodes.forEach(reveal), 1400);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return null;
}
