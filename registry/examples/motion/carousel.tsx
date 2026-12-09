"use client";

import { useRef } from "react";

/**
 * Patrón: carousel con scroll-snap nativo. El browser maneja el gesto
 * (táctil y trackpad incluidos); los botones solo empujan el scroll.
 * Sin librerías, accesible, y respeta reduced-motion vía scroll-behavior.
 */
export default function Carousel() {
  const track = useRef<HTMLDivElement>(null);

  const page = (dir: 1 | -1) => {
    const el = track.current!;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <div className="w-full">
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth motion-reduce:scroll-auto"
        aria-label="Carrusel de novedades"
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <div
            key={n}
            className="flex h-40 w-4/5 shrink-0 snap-start items-center justify-center rounded-lg border border-primary-border bg-primary-subtle text-2xl font-medium text-primary-active sm:w-3/5"
          >
            {n}
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => page(-1)}
          aria-label="Anterior"
          className="size-9 rounded-full border border-border text-fg-muted transition-colors hover:bg-surface hover:text-fg"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => page(1)}
          aria-label="Siguiente"
          className="size-9 rounded-full border border-border text-fg-muted transition-colors hover:bg-surface hover:text-fg"
        >
          →
        </button>
      </div>
    </div>
  );
}
