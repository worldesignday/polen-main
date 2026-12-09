import { t, type Token } from "./types";

/**
 * Elevación FDS — effect styles `Elevation/xs…2xl` de 🌻 FDS Design Tokens.
 * xs y lg vienen de los `Shadow/*` originales; el resto completa la misma
 * curva. Color de sombra único: rgb(10 13 18), solo cambia el alpha.
 */
export interface ElevationToken {
  css: string;
  use: string;
}

const c = (a: number) => `rgb(10 13 18 / ${a})`;

export const elevation: Record<string, Token<ElevationToken>> = {
  xs: t({ css: `0 1px 2px 0 ${c(0.05)}`, use: "Apenas despega: inputs, botones neutros, cards en reposo." }, "figma"),
  sm: t({ css: `0 1px 3px 0 ${c(0.1)}, 0 1px 2px -1px ${c(0.1)}`, use: "Cards interactivas en reposo, segmentos activos." }, "figma"),
  md: t({ css: `0 4px 6px -1px ${c(0.1)}, 0 2px 4px -2px ${c(0.06)}`, use: "Cards en hover, dropdowns compactos." }, "figma"),
  lg: t({ css: `0 12px 16px -4px ${c(0.08)}, 0 4px 6px -2px ${c(0.03)}`, use: "Menús, popovers, tooltips, toasts." }, "figma"),
  xl: t({ css: `0 20px 24px -4px ${c(0.08)}, 0 8px 8px -4px ${c(0.03)}`, use: "Modales y drawers." }, "figma"),
  "2xl": t({ css: `0 24px 48px -12px ${c(0.18)}`, use: "Máxima elevación: overlays sobre overlays, media destacada." }, "figma"),
};
