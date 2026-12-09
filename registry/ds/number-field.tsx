"use client";

import { NumberField as Base } from "@base-ui/react/number-field";
import { Minus, Plus } from "./icons";
import { FieldFrame, fieldShell, fieldSizes, type FieldShellProps, type FieldSize } from "./input";

/**
 * Number field — componente NUEVO. Un número con botones − / + a los lados,
 * para cantidades acotadas (cupos, cuotas, cantidad de ítems). Para números
 * largos o libres (DNI, teléfono) usá Input con inputMode="numeric".
 *   campo = Input (mismos tokens y altos); botones del alto del campo,
 *   separados por border/default, icono icon/muted → hover bg/subtle
 * Flechas ↑↓ (Shift = paso grande), rueda, scrub con el mouse, formato con
 * Intl y aria-valuenow: Base UI NumberField.
 */
export interface NumberFieldProps extends FieldShellProps {
  value?: number | null;
  defaultValue?: number;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Paso con Shift presionado */
  largeStep?: number;
  /** Opciones de Intl.NumberFormat: moneda, decimales, unidades */
  format?: Intl.NumberFormatOptions;
  /** Locale para el formato. Por defecto es-AR (1.250,50) */
  locale?: string;
  required?: boolean;
  disabled?: boolean;
  name?: string;
  "aria-label"?: string;
}

const btnSize: Record<FieldSize, string> = { sm: "w-8", md: "w-10", lg: "w-12" };

export function NumberField({ size = "md", label, hint, error, className, required, disabled, name, min, max, step, largeStep, format, locale = "es-AR", value, defaultValue, onValueChange, ...props }: NumberFieldProps) {
  const s = fieldSizes[size];
  const btn = `flex h-full shrink-0 items-center justify-center text-icon-muted transition-colors hover:bg-bg-subtle hover:text-icon focus-visible:shadow-[inset_0_0_0_2px_var(--focus-ring)] focus-visible:outline-none data-disabled:cursor-not-allowed data-disabled:text-fg-disabled data-disabled:hover:bg-transparent ${btnSize[size]} [&_svg]:size-4`;

  return (
    <FieldFrame label={label} hint={hint} error={error} required={required} disabled={disabled} className={className}>
      <Base.Root value={value} defaultValue={defaultValue} onValueChange={(v) => onValueChange?.(v)} min={min} max={max} step={step} largeStep={largeStep} format={format} locale={locale} name={name} required={required} disabled={disabled} className="w-full">
        <Base.Group className={`${fieldShell} ${s.text} overflow-hidden ${size === "sm" ? "h-8" : size === "md" ? "h-10" : "h-12"} has-data-disabled:bg-bg-subtle`}>
          <Base.Decrement aria-label="Restar" className={`${btn} border-r border-border`}>
            <Minus />
          </Base.Decrement>
          <Base.Input
            aria-label={props["aria-label"]}
            className="h-full min-w-0 flex-1 bg-transparent text-center tabular-nums outline-none placeholder:text-fg-subtle disabled:cursor-not-allowed disabled:text-fg-disabled"
          />
          <Base.Increment aria-label="Sumar" className={`${btn} border-l border-border`}>
            <Plus />
          </Base.Increment>
        </Base.Group>
      </Base.Root>
    </FieldFrame>
  );
}
