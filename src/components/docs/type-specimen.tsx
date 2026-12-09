"use client";

import { useState } from "react";
import { typeScales, fontWeight, letterSpacing, type TypeTier } from "@/tokens";

const DEFAULT_SAMPLE = "Un sistema, una voz visual.";

const tierMeta: Record<TypeTier, { label: string; desc: string }> = {
  text: { label: "Text", desc: "Cuerpo, UI y controles — 12 a 24 px." },
  heading: { label: "Heading", desc: "Títulos de sección y de página — 32 a 72 px." },
  display: { label: "Display", desc: "Piezas de marca y hero — 96 a 192 px." },
};

function Tier({ tier, sample }: { tier: TypeTier; sample: string }) {
  const { label, desc } = tierMeta[tier];
  const text = sample || DEFAULT_SAMPLE;

  return (
    <section>
      <div className="mb-2 flex items-baseline gap-3">
        <h3 className="text-md font-medium text-fg">{label}</h3>
        <span className="text-xs text-fg-subtle">{desc}</span>
      </div>
      <div className="divide-y divide-border overflow-hidden rounded-lg border border-border">
        {Object.entries(typeScales[tier])
          .reverse()
          .map(([step, token]) => (
            <div key={step} className="flex flex-col gap-1 px-4 py-3.5">
              <span className="flex items-center gap-2 font-mono text-xs text-fg-subtle">
                <span className="text-fg-muted">
                  {tier === "text" ? "text" : tier}-{step}
                </span>
                <span>
                  {token.value.fontSize}/{token.value.lineHeight}
                </span>
              </span>
              {/* preview a tamaño real, una línea, con leading ajustado para no romper la fila */}
              <p
                className="truncate leading-none text-fg"
                style={{ fontSize: token.value.fontSize, fontWeight: 500 }}
              >
                {text}
              </p>
            </div>
          ))}
      </div>
    </section>
  );
}

export function TypeSpecimen() {
  const [sample, setSample] = useState(DEFAULT_SAMPLE);
  const text = sample || DEFAULT_SAMPLE;

  return (
    <div className="mt-6 space-y-10">
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium uppercase tracking-wide text-fg-subtle">
          Texto de muestra
        </span>
        <input
          type="text"
          value={sample}
          onChange={(e) => setSample(e.target.value)}
          placeholder={DEFAULT_SAMPLE}
          className="rounded-md border border-border bg-bg px-3 py-2 text-sm text-fg placeholder:text-fg-subtle"
        />
      </label>

      <Tier tier="text" sample={sample} />
      <Tier tier="heading" sample={sample} />
      <Tier tier="display" sample={sample} />

      {/* Pesos */}
      <section>
        <div className="mb-2 flex items-baseline gap-3">
          <h3 className="text-md font-medium text-fg">Pesos</h3>
          <span className="text-xs text-fg-subtle">
            PP Neue Montreal Variable — {Object.keys(fontWeight).length} pesos oficiales.
          </span>
        </div>
        <div className="divide-y divide-border overflow-hidden rounded-lg border border-border">
          {Object.entries(fontWeight).map(([name, token]) => (
            <div key={name} className="flex items-center gap-4 px-4 py-3">
              <span className="w-28 shrink-0 font-mono text-xs text-fg-subtle">
                {name}
                <span className="ml-1.5 text-fg-muted">{token.value}</span>
              </span>
              <p
                className="truncate text-2xl leading-none text-fg"
                style={{ fontWeight: token.value }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tracking / letter spacing */}
      <section>
        <div className="mb-2 flex items-baseline gap-3">
          <h3 className="text-md font-medium text-fg">Letter spacing</h3>
          <span className="text-xs text-fg-subtle">
            Para eyebrows y labels en mayúsculas. Default = xs (0).
          </span>
        </div>
        <div className="divide-y divide-border overflow-hidden rounded-lg border border-border">
          {Object.entries(letterSpacing).map(([name, token]) => (
            <div key={name} className="flex items-center gap-4 px-4 py-3">
              <span className="w-20 shrink-0 font-mono text-xs text-fg-subtle">
                {name}
                <span className="ml-1.5 text-fg-muted">{token.value}px</span>
              </span>
              <p
                className="truncate text-sm font-medium uppercase text-fg"
                style={{ letterSpacing: token.value }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
