import { t, type Token } from "./types";

/**
 * Tipografía FDS — extraída del export de variables de Figma
 * (colección "Typography", modo "Value", 2026-07-05). Todos los valores son
 * oficiales. La familia es PP Neue Montreal (display y body); carga vía
 * next/font/local en layout.tsx y se expone como var(--font-pp-neue).
 */

export const fontFamily = {
  display: t("PP Neue Montreal", "figma"),
  body: t("PP Neue Montreal", "figma"),
};

/** Stack CSS real aplicado (la var apunta a la fuente self-hosted). */
export const fontStack = `var(--font-pp-neue), system-ui, sans-serif`;

/** Pesos disponibles (nombre del estilo Figma → weight numérico). */
export const fontWeight: Record<string, Token<number>> = {
  regular: t(400, "figma"),
  medium: t(500, "figma"),
  semibold: t(600, "figma"),
  bold: t(700, "figma"),
};

export interface TypeStep {
  fontSize: number;
  lineHeight: number;
}

/** Tier `text` — cuerpo, UI y controles (12–24 px). */
export const textScale: Record<string, Token<TypeStep>> = {
  xs: t({ fontSize: 12, lineHeight: 18 }, "figma"),
  sm: t({ fontSize: 14, lineHeight: 20 }, "figma"),
  md: t({ fontSize: 16, lineHeight: 24 }, "figma"),
  lg: t({ fontSize: 18, lineHeight: 28 }, "figma"),
  xl: t({ fontSize: 20, lineHeight: 30 }, "figma"),
  "2xl": t({ fontSize: 24, lineHeight: 32 }, "figma"),
};

/** Tier `heading` — títulos de sección y de página (32–72 px). */
export const headingScale: Record<string, Token<TypeStep>> = {
  xs: t({ fontSize: 32, lineHeight: 52 }, "figma"),
  sm: t({ fontSize: 36, lineHeight: 56 }, "figma"),
  md: t({ fontSize: 40, lineHeight: 64 }, "figma"),
  lg: t({ fontSize: 48, lineHeight: 72 }, "figma"),
  xl: t({ fontSize: 64, lineHeight: 92 }, "figma"),
  "2xl": t({ fontSize: 72, lineHeight: 104 }, "figma"),
};

/** Tier `display` — piezas de marca y hero (96–192 px). */
export const displayScale: Record<string, Token<TypeStep>> = {
  xs: t({ fontSize: 96, lineHeight: 132 }, "figma"),
  sm: t({ fontSize: 128, lineHeight: 172 }, "figma"),
  md: t({ fontSize: 144, lineHeight: 192 }, "figma"),
  lg: t({ fontSize: 160, lineHeight: 212 }, "figma"),
  xl: t({ fontSize: 176, lineHeight: 232 }, "figma"),
  "2xl": t({ fontSize: 192, lineHeight: 252 }, "figma"),
};

/** Escala de tracking en px — para eyebrows/labels en mayúsculas. Default = xs (0). */
export const letterSpacing: Record<string, Token<number>> = {
  xs: t(0, "figma"),
  sm: t(2, "figma"),
  md: t(4, "figma"),
  lg: t(6, "figma"),
  xl: t(8, "figma"),
};

/** Los tres tiers juntos, para docs que iteran por tier. */
export const typeScales = {
  text: textScale,
  heading: headingScale,
  display: displayScale,
} as const;

export type TypeTier = keyof typeof typeScales;
