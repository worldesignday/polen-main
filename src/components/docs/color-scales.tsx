"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { ramps, base, baseDark, type RampFamily, type RampMeta } from "@/tokens";
import { relativeLuminance, contrastRatio } from "@/lib/contrast";

const families: { id: RampFamily; label: string; desc: string }[] = [
  { id: "brand", label: "Marca", desc: "El verde de Polen. Acciones, enlaces y acentos." },
  { id: "neutral", label: "Neutral", desc: "El chrome del producto: fondos, bordes y texto." },
  { id: "semantic", label: "Semánticas", desc: "Feedback de estado. Su significado es fijo." },
  {
    id: "extended",
    label: "Extendidas",
    desc: "Paleta de apoyo para categorías, datos y material de marca.",
  },
];

/** Texto legible sobre el propio color del paso */
const inkOn = (hex: string) => (relativeLuminance(hex) < 0.35 ? "#ffffff" : "#000000");

interface Detail {
  step: string;
  hex: string;
  copied: boolean;
}

function Ramp({
  ramp,
  dark,
  pageBg,
}: {
  ramp: RampMeta;
  dark: boolean;
  pageBg: string;
}) {
  const [detail, setDetail] = useState<Detail | null>(null);
  const scale = dark ? ramp.dark : ramp.light;
  const steps = Object.entries(scale);

  const copy = (step: string, hex: string) => {
    navigator.clipboard.writeText(hex);
    setDetail({ step, hex, copied: true });
    setTimeout(
      () => setDetail((d) => (d?.step === step ? { ...d, copied: false } : d)),
      1400,
    );
  };

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <h3 className="text-md font-medium text-fg">{ramp.name}</h3>
        <p className="text-xs text-fg-subtle">{ramp.use}</p>
      </div>

      {/* Banda continua: los 12 pasos pegados, esquinas solo en los extremos */}
      <div
        className="mt-2 flex overflow-hidden rounded-md border border-border"
        onMouseLeave={() => setDetail(null)}
      >
        {steps.map(([step, token]) => (
          <button
            key={step}
            type="button"
            aria-label={`${ramp.name}/${step}, ${token.value}. Click para copiar`}
            onClick={() => copy(step, token.value)}
            onMouseEnter={() => setDetail({ step, hex: token.value, copied: false })}
            onFocus={() => setDetail({ step, hex: token.value, copied: false })}
            style={{ backgroundColor: token.value, color: inkOn(token.value) }}
            className="relative h-16 flex-1 cursor-pointer outline-none focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus-ring"
          >
            {/* Marca el paso apuntado sin desplazar nada */}
            <span
              aria-hidden
              className={`absolute inset-x-0 bottom-1.5 text-center text-[13px] leading-none transition-opacity ${
                detail?.step === step ? "opacity-60" : "opacity-0"
              }`}
            >
              ●
            </span>
          </button>
        ))}
      </div>

      {/* Números de paso — siempre visibles, fuera del color */}
      <div className="flex select-none" aria-hidden>
        {steps.map(([step]) => (
          <span
            key={step}
            className={`flex-1 pt-1 text-center font-mono text-[11px] tabular-nums transition-colors ${
              detail?.step === step ? "text-fg" : "text-fg-subtle"
            }`}
          >
            {step}
          </span>
        ))}
      </div>

      {/* Línea de detalle — altura reservada, así nada salta al hacer hover */}
      <p className="mt-1.5 flex h-5 items-center gap-2 text-xs" aria-live="polite">
        {detail ? (
          <>
            <span className="font-mono text-fg">
              {ramp.name}/{detail.step}
            </span>
            <span className="font-mono uppercase text-fg-muted">{detail.hex}</span>
            <span className="text-fg-subtle">
              {contrastRatio(detail.hex, pageBg).toFixed(2)}:1 sobre el fondo
            </span>
            {detail.copied && (
              <span className="font-medium text-primary">✓ copiado</span>
            )}
          </>
        ) : (
          <span className="text-fg-subtle">
            Pasá el cursor por un paso para ver su valor — click para copiarlo.
          </span>
        )}
      </p>
    </div>
  );
}

function BaseRow({ dark }: { dark: boolean }) {
  const entries = [
    { name: "Base/Background", token: (dark ? baseDark : base).background },
    { name: "Base/White", token: base.white },
    { name: "Base/Black", token: base.black },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {entries.map(({ name, token }) => (
        <div
          key={name}
          className="flex items-center gap-3 rounded-md border border-border p-2"
        >
          <span
            className="size-10 shrink-0 rounded-sm border border-border"
            style={{ backgroundColor: token.value }}
          />
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-sm text-fg">{name}</span>
            <span className="font-mono text-xs uppercase text-fg-muted">
              {token.value}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * Sin props: las 11 rampas agrupadas por familia (página de Fundamentos).
 * Con `scales`: solo esas rampas, en ese orden y bajo un título propio
 * (p. ej. la armonía cromática institucional en /identidad/color).
 */
export function ColorScales({ scales, title, description }: { scales?: string[]; title?: string; description?: string }) {
  const { resolvedTheme } = useTheme();
  // Antes del mount resolvedTheme es undefined → mostramos light (coincide con SSR)
  const dark = resolvedTheme === "dark";
  const pageBg = (dark ? ramps[1].dark : ramps[1].light)["1"].value; // Grey/1 = --bg

  if (scales) {
    const selected = scales.map((name) => {
      const ramp = ramps.find((r) => r.name === name);
      if (!ramp) throw new Error(`La rampa "${name}" no existe en tokens/color.ts`);
      return ramp;
    });
    return (
      <section className="mt-6 space-y-6">
        {title && (
          <div className="border-b border-border pb-2">
            <h3 className="text-sm font-medium uppercase tracking-wide text-fg">{title}</h3>
            {description && <p className="mt-0.5 text-xs text-fg-subtle">{description}</p>}
          </div>
        )}
        {selected.map((ramp) => (
          <Ramp key={ramp.name} ramp={ramp} dark={dark} pageBg={pageBg} />
        ))}
      </section>
    );
  }

  return (
    <div className="mt-6 space-y-10">
      <p className="text-xs text-fg-subtle">
        Mostrando el tema <strong className="font-medium text-fg-muted">{dark ? "dark" : "light"}</strong> —
        cambialo con el toggle del header y las 11 rampas se recalculan.
      </p>

      {families.map(({ id, label, desc }) => {
        const group = ramps.filter((r) => r.family === id);
        return (
          <section key={id} className="space-y-6">
            <div className="border-b border-border pb-2">
              <h3 className="text-sm font-medium uppercase tracking-wide text-fg">
                {label}
              </h3>
              <p className="mt-0.5 text-xs text-fg-subtle">{desc}</p>
            </div>
            {group.map((ramp) => (
              <Ramp key={ramp.name} ramp={ramp} dark={dark} pageBg={pageBg} />
            ))}
            {id === "neutral" && <BaseRow dark={dark} />}
          </section>
        );
      })}
    </div>
  );
}
