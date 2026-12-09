"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { ramps, base, baseDark } from "@/tokens";
import { wcag, relativeLuminance } from "@/lib/contrast";

interface Option {
  label: string;
  hex: string;
}

interface OptionGroup {
  label: string;
  options: Option[];
}

function buildGroups(dark: boolean): OptionGroup[] {
  return [
    {
      label: "Base",
      options: [
        { label: "Base/Background", hex: (dark ? baseDark : base).background.value },
        { label: "Base/White", hex: base.white.value },
        { label: "Base/Black", hex: base.black.value },
        { label: "Base/On Primary", hex: base.onPrimary.value },
      ],
    },
    ...ramps.map(({ name, light, dark: darkScale }) => ({
      label: name,
      options: Object.entries(dark ? darkScale : light).map(([step, token]) => ({
        label: `${name}/${step}`,
        hex: token.value,
      })),
    })),
  ];
}

/**
 * La selección se guarda por token ("Primary/11"), no por hex: así sigue al
 * tema activo igual que el resto de la página. Guardarla por hex hacía que al
 * pasar a dark el valor dejara de existir en la paleta y perdiera el nombre.
 */
const hexFor = (groups: OptionGroup[], label: string) =>
  groups.flatMap((g) => g.options).find((o) => o.label === label)?.hex ?? "#000000";

/** Marca de selección legible sobre el propio color */
const inkOn = (hex: string) => (relativeLuminance(hex) < 0.35 ? "#ffffff" : "#000000");

function Check({ pass, label }: { pass: boolean; label: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium ${
        pass
          ? "bg-primary-subtle text-primary-active"
          : "bg-surface text-fg-muted line-through decoration-fg-subtle"
      }`}
    >
      {pass ? "✓" : "✕"} {label}
    </span>
  );
}

/**
 * Selector visual — reemplaza al <select> nativo, que con 136 opciones
 * renderizaba una lista de texto del sistema operativo imposible de escanear.
 * Acá se elige el color viendo el color.
 */
function SwatchPicker({
  label,
  token,
  hex,
  groups,
  onChange,
}: {
  label: string;
  /** Token seleccionado, ej. "Primary/11" */
  token: string;
  /** Su valor en el tema activo */
  hex: string;
  groups: OptionGroup[];
  onChange: (token: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pick = (next: string) => {
    onChange(next);
    setOpen(false);
  };

  return (
    <div ref={root} className="relative flex flex-1 flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-fg-subtle">
        {label}
      </span>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2.5 rounded-md border border-border bg-bg px-2.5 py-2 text-left transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
      >
        <span
          className="size-6 shrink-0 rounded-sm border border-border"
          style={{ backgroundColor: hex }}
        />
        <span className="flex min-w-0 flex-1 flex-col leading-tight">
          <span className="truncate text-sm text-fg">{token}</span>
          <span className="font-mono text-xs uppercase text-fg-muted">{hex}</span>
        </span>
        <span aria-hidden className="text-xs text-fg-subtle">
          {open ? "▲" : "▼"}
        </span>
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute left-0 top-full z-20 mt-1.5 max-h-80 w-[min(30rem,80vw)] overflow-y-auto rounded-lg border border-border bg-bg p-3 shadow-lg"
        >
          {groups.map((group) => (
            <div key={group.label} className="mb-3 last:mb-0">
              <span className="text-[11px] font-medium uppercase tracking-wide text-fg-subtle">
                {group.label}
              </span>
              <div
                className={`mt-1 grid gap-1 ${
                  group.label === "Base" ? "grid-cols-4" : "grid-cols-12"
                }`}
              >
                {group.options.map((o) => {
                  const active = o.label === token;
                  return (
                    <button
                      key={o.label}
                      type="button"
                      aria-label={`${o.label}, ${o.hex}`}
                      aria-pressed={active}
                      onClick={() => pick(o.label)}
                      style={{ backgroundColor: o.hex, color: inkOn(o.hex) }}
                      className="flex h-7 items-center justify-center rounded-sm border border-border text-[11px] leading-none transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                    >
                      {active ? "✓" : ""}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ContrastChecker() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  const groups = buildGroups(dark);

  const [fgToken, setFgToken] = useState("Primary/11");
  const [bgToken, setBgToken] = useState("Base/White");

  const fg = hexFor(groups, fgToken);
  const bg = hexFor(groups, bgToken);
  const result = wcag(fg, bg);

  return (
    <div className="mt-6 rounded-lg border border-border bg-bg-subtle p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <SwatchPicker
          label="Texto"
          token={fgToken}
          hex={fg}
          groups={groups}
          onChange={setFgToken}
        />
        <button
          type="button"
          aria-label="Intercambiar texto y fondo"
          onClick={() => {
            setFgToken(bgToken);
            setBgToken(fgToken);
          }}
          className="self-center rounded-md border border-border bg-bg p-2 text-fg-muted transition-colors hover:text-fg sm:self-end sm:py-3.5"
        >
          ⇄
        </button>
        <SwatchPicker
          label="Fondo"
          token={bgToken}
          hex={bg}
          groups={groups}
          onChange={setBgToken}
        />
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row">
        <div
          className="flex flex-1 flex-col justify-center gap-1 rounded-md border border-border px-5 py-6"
          style={{ backgroundColor: bg, color: fg }}
        >
          <span className="text-lg font-medium">Un sistema, una voz visual.</span>
          <span className="text-sm">
            Polen documenta tokens, componentes y motion.
          </span>
        </div>
        <div className="flex flex-col justify-center gap-2 sm:w-44">
          <span className="font-mono text-3xl font-medium text-fg">
            {result.ratio.toFixed(2)}
            <span className="text-lg text-fg-subtle">:1</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            <Check pass={result.aaNormal} label="AA" />
            <Check pass={result.aaLarge} label="AA Large" />
            <Check pass={result.aaaNormal} label="AAA" />
          </div>
        </div>
      </div>
    </div>
  );
}
