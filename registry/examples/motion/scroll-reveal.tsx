"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { easing } from "@/tokens";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Patrón: reveal on scroll. Las cards entran con fade-up (una sola vez)
 * cuando cruzan el 85% del scroller. En tu página, omití `scroller`
 * (por defecto usa el viewport) — acá apunta al contenedor del demo.
 */
export default function ScrollReveal() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((card) => {
          gsap.from(card, {
            y: 32,
            autoAlpha: 0,
            duration: 0.6,
            ease: easing.enter.value.gsap,
            scrollTrigger: {
              trigger: card,
              scroller: scope.current, // ← omitir en una página real
              start: "top 85%",
              once: true,
            },
          });
        });
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className="h-64 w-full overflow-y-auto rounded-md border border-border">
      <p className="p-4 text-sm text-fg-muted">Scrolleá dentro de este panel ↓</p>
      <div className="flex flex-col gap-4 p-4 pt-40">
        {["Inscripciones", "Calendario", "Materias", "Biblioteca"].map((title) => (
          <div
            key={title}
            data-reveal
            className="rounded-lg border border-primary-border bg-primary-subtle p-5"
          >
            <h3 className="font-medium text-primary-active">{title}</h3>
            <p className="mt-1 text-sm text-fg-muted">
              Entra con fade-up al cruzar el umbral del scroll.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
