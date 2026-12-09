"use client";

import type { ComponentProps, ReactNode } from "react";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup as Base } from "@base-ui/react/toggle-group";

/**
 * Toggle group — componente NUEVO (control segmentado). Un conjunto de
 * opciones donde se elige una (o varias con `multiple`) y el efecto es
 * inmediato: alinear texto, vista lista/grilla, Día/Semana/Mes.
 *   pista bg/surface · padding 4 · radius-md (full) · item 28 / 36
 *   activo: bg/elevated + Elevation/xs + text/default · reposo text/muted
 * Es el mismo dibujo que Tabs "segmented", pero no navega: es un control.
 * Roving tabindex, aria-pressed y teclado: Base UI ToggleGroup.
 */
export interface ToggleGroupProps extends Omit<ComponentProps<typeof Base>, "className" | "render"> {
  size?: "sm" | "md";
  radius?: "full" | "semi";
  className?: string;
}

export function ToggleGroup({ size = "md", radius = "semi", className = "", ...props }: ToggleGroupProps) {
  const round = radius === "full" ? "rounded-full [&_button]:rounded-full" : "rounded-md [&_button]:rounded-sm";
  const item = size === "sm" ? "[&_button]:h-7 [&_button]:px-2.5 [&_button]:text-sm [&_button]:[&_svg]:size-4" : "[&_button]:h-9 [&_button]:px-3 [&_button]:text-sm [&_button]:[&_svg]:size-4";
  return (
    <Base
      {...props}
      className={`inline-flex items-center gap-0.5 bg-surface p-1 data-disabled:opacity-(--ds-opacity-disabled) ${round} ${item} ${className}`.trim()}
    />
  );
}

export interface ToggleItemProps extends Omit<ComponentProps<typeof Toggle>, "className" | "render"> {
  icon?: ReactNode;
  children?: ReactNode;
}

export function ToggleItem({ icon, children, ...props }: ToggleItemProps) {
  return (
    <Toggle
      {...props}
      className="flex cursor-default items-center justify-center gap-1.5 whitespace-nowrap font-medium text-fg-muted outline-none transition-colors select-none hover:text-fg focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] data-pressed:bg-bg-elevated data-pressed:text-fg data-pressed:shadow-xs data-disabled:cursor-not-allowed data-disabled:text-fg-disabled aria-[label]:px-0 aria-[label]:aspect-square"
    >
      {icon}
      {children}
    </Toggle>
  );
}
