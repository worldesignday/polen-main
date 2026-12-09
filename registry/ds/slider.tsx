"use client";

import type { ReactNode } from "react";
import { Slider as Base } from "@base-ui/react/slider";

/**
 * Slider — componente NUEVO. Elige un valor —o un rango— dentro de una escala
 * continua, cuando la precisión exacta importa menos que la relación
 * (volumen, presupuesto, filtro de precio). Para un número exacto, Number field.
 *   pista 6 · bg/surface · relleno primary/solid · thumb 20 bg/elevated +
 *   borde 2 primary/accent + Elevation/sm · foco: anillo focus/ring
 *   disabled: opacity-disabled
 * Teclado (←→, Home/End, PageUp/Down), arrastre táctil, aria-valuetext: Base UI.
 */
export interface SliderProps {
  /** Un número, o [min, max] para un rango */
  value?: number | number[];
  defaultValue?: number | number[];
  onValueChange?: (value: number | number[]) => void;
  /** Al soltar (para no disparar un fetch en cada pixel) */
  onValueCommitted?: (value: number | number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: ReactNode;
  /** Muestra el valor actual a la derecha del label */
  showValue?: boolean;
  /** Cómo escribir el valor: (v) => `$ ${v}` */
  format?: (value: number) => string;
  disabled?: boolean;
  name?: string;
  "aria-label"?: string;
  className?: string;
}

export function Slider({ value, defaultValue = 0, onValueChange, onValueCommitted, min = 0, max = 100, step = 1, label, showValue, format = (v) => String(v), disabled, name, className = "", ...props }: SliderProps) {
  const current = value ?? defaultValue;
  const thumbs = Array.isArray(current) ? current.length : 1;
  return (
    <Base.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={(v) => onValueChange?.(v)}
      onValueCommitted={(v) => onValueCommitted?.(v)}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      name={name}
      className={`flex w-full flex-col gap-2 data-disabled:opacity-(--ds-opacity-disabled) ${className}`.trim()}
    >
      {(label || showValue) && (
        <div className="flex items-baseline justify-between gap-3 text-sm">
          {label && <Base.Label className="font-medium text-fg">{label}</Base.Label>}
          {showValue && (
            <Base.Value className="ml-auto tabular-nums text-fg-muted">
              {(_formatted: readonly string[], values: readonly number[]) => values.map(format).join(" – ")}
            </Base.Value>
          )}
        </div>
      )}
      <Base.Control className="flex w-full touch-none items-center py-2 select-none">
        <Base.Track className="relative h-1.5 w-full rounded-full bg-surface select-none">
          <Base.Indicator className="rounded-full bg-primary select-none" />
          {Array.from({ length: thumbs }, (_, i) => (
            <Base.Thumb
              key={i}
              index={i}
              aria-label={props["aria-label"] ?? (thumbs > 1 ? (i === 0 ? "Mínimo" : "Máximo") : undefined)}
              getAriaValueText={(_f, v) => format(v)}
              className="size-5 rounded-full border-2 border-primary-accent bg-bg-elevated shadow-sm select-none has-[:focus-visible]:shadow-[0_0_0_2px_var(--bg),0_0_0_4px_var(--focus-ring)] data-dragging:border-primary-accent-active"
            />
          ))}
        </Base.Track>
      </Base.Control>
    </Base.Root>
  );
}
