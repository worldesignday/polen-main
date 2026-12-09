import { t, type Token } from "./types";

/**
 * Spacing FDS en px — colección "Spacing" de 🌻 FDS Design Tokens (19 variables,
 * `spacing-{name}` en Figma). Todos oficiales; ojo que 6xl es 36, no 40.
 */
export const spacing: Record<string, Token<number>> = {
  none: t(0, "figma"),
  xxs: t(2, "figma"),
  xs: t(4, "figma"),
  sm: t(6, "figma"),
  md: t(8, "figma"),
  lg: t(10, "figma"),
  xl: t(12, "figma"),
  "2xl": t(16, "figma"),
  "3xl": t(20, "figma"),
  "4xl": t(24, "figma"),
  "5xl": t(32, "figma"),
  "6xl": t(36, "figma"),
  "7xl": t(40, "figma"),
  "8xl": t(48, "figma"),
  "9xl": t(64, "figma"),
  "10xl": t(80, "figma"),
  "11xl": t(96, "figma"),
  "12xl": t(128, "figma"),
  "13xl": t(160, "figma"),
};
