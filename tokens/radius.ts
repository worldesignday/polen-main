import { t, type Token } from "./types";

/**
 * Radius FDS en px — colección "Radius" de 🌻 FDS Design Tokens (11 variables,
 * `radius-{name}` en Figma). Semi = per-size (sm..xl), Full = pill.
 */
export const radius: Record<string, Token<number>> = {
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
  full: t(9999, "figma"),
};
