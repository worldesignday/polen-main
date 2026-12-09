"use client";

import { useState } from "react";
import { duration, easing } from "@/tokens";
import { SourceBadge } from "./source-badge";

const usage: Record<string, string> = {
  instant: "Feedback inmediato: hover, focus, toggles.",
  fast: "Micro-interacciones: dropdowns, tooltips, chips.",
  base: "El default: modales, reveals, transiciones de contenido.",
  slow: "Elementos grandes: paneles, drawers, hero.",
  slower: "Escenas completas o secuencias coreografiadas.",
};

export function DurationScale() {
  const [playingAll, setPlayingAll] = useState(false);

  const playAll = () => {
    setPlayingAll(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setPlayingAll(true)));
  };

  return (
    <div className="mt-6 overflow-hidden rounded-lg border border-border">
      <div className="flex items-center justify-between border-b border-border bg-bg-subtle px-4 py-2.5">
        <span className="text-xs font-medium uppercase tracking-wide text-fg-subtle">
          Todas con ease-move — click para comparar
        </span>
        <button
          type="button"
          onClick={playAll}
          className="rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-fg transition-colors hover:bg-primary-hover"
        >
          ▶ Reproducir
        </button>
      </div>
      {Object.entries(duration).map(([name, token]) => (
        <div
          key={name}
          className="flex items-center gap-4 border-b border-border px-4 py-3 last:border-b-0"
        >
          <code className="w-16 shrink-0 font-mono text-[13px] text-fg">{name}</code>
          <span className="w-14 shrink-0 font-mono text-[13px] text-fg-muted">
            {token.value}ms
          </span>
          <div className="relative h-5 flex-1 rounded-full bg-bg-subtle">
            <span
              className="absolute top-0.5 size-4 rounded-full bg-primary"
              style={{
                left: playingAll ? "calc(100% - 18px)" : "2px",
                transition: playingAll
                  ? `left ${token.value}ms ${easing.move.value.css}`
                  : "none",
              }}
            />
          </div>
          <span className="hidden w-56 shrink-0 text-xs text-fg-muted lg:block">
            {usage[name]}
          </span>
          <SourceBadge source={token.source} />
        </div>
      ))}
    </div>
  );
}
