"use client";

import { useState } from "react";
import { easing } from "@/tokens";
import { SourceBadge } from "./source-badge";

/** Extrae los puntos de control de "cubic-bezier(a, b, c, d)" */
function parseBezier(css: string): [number, number, number, number] {
  const m = css.match(/cubic-bezier\(([^)]+)\)/);
  const [a, b, c, d] = m![1].split(",").map(Number);
  return [a, b, c, d];
}

function CurveSvg({ css }: { css: string }) {
  const [x1, y1, x2, y2] = parseBezier(css);
  // viewBox 0-100; y invertida (SVG crece hacia abajo). Padding vertical para overshoot.
  const path = `M 0 100 C ${x1 * 100} ${100 - y1 * 100}, ${x2 * 100} ${100 - y2 * 100}, 100 0`;
  return (
    <svg viewBox="-8 -30 116 160" className="h-28 w-full" aria-hidden>
      <line x1="0" y1="100" x2="100" y2="100" stroke="var(--border)" strokeWidth="1" />
      <line x1="0" y1="0" x2="100" y2="0" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
      <path d={path} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="0" cy="100" r="3" fill="var(--fg-subtle)" />
      <circle cx="100" cy="0" r="3" fill="var(--primary)" />
    </svg>
  );
}

function EasingCard({
  name,
  css,
  gsapName,
  source,
  description,
}: {
  name: string;
  css: string;
  gsapName: string;
  source: (typeof easing)[string]["source"];
  description: string;
}) {
  const [playing, setPlaying] = useState(false);

  const play = () => {
    setPlaying(false);
    // reflow para reiniciar la transición
    requestAnimationFrame(() => requestAnimationFrame(() => setPlaying(true)));
  };

  return (
    <button
      type="button"
      onClick={play}
      className="group flex flex-col gap-3 rounded-lg border border-border bg-bg p-4 text-left transition-colors hover:border-border-strong"
      aria-label={`Reproducir easing ${name}`}
    >
      <div className="flex items-center justify-between gap-2">
        <code className="font-mono text-sm font-medium text-fg">ease-{name}</code>
        <SourceBadge source={source} />
      </div>

      <CurveSvg css={css} />

      {/* Pista de demo: la bola cruza con la curva real */}
      <div className="relative h-6 rounded-full bg-bg-subtle">
        <span
          className="absolute top-1 size-4 rounded-full bg-primary"
          style={{
            left: playing ? "calc(100% - 20px)" : "4px",
            transition: playing ? `left 900ms ${css}` : "none",
          }}
        />
      </div>

      <p className="text-xs leading-5 text-fg-muted">{description}</p>
      <div className="flex flex-col gap-0.5 font-mono text-[11px] text-fg-subtle">
        <span className="truncate">{css}</span>
        <span>gsap: &quot;{gsapName}&quot;</span>
      </div>
      <span className="text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
        ▶ Click para reproducir
      </span>
    </button>
  );
}

const descriptions: Record<string, string> = {
  enter: "Entradas a escena: desacelera fuerte al final. El default del sistema.",
  exit: "Salidas: acelera y se va rápido, sin robar atención.",
  move: "Reacomodos entre posiciones visibles: arranque y freno suaves.",
  emphasis: "Overshoot para énfasis puntual — confirmaciones, badges. Con moderación.",
};

export function EasingVisualizer() {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {Object.entries(easing).map(([name, token]) => (
        <EasingCard
          key={name}
          name={name}
          css={token.value.css}
          gsapName={token.value.gsap}
          source={token.source}
          description={descriptions[name] ?? ""}
        />
      ))}
    </div>
  );
}
