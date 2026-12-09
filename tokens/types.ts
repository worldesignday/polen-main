/**
 * Procedencia de cada token:
 * - "figma"        → extraído de FDS Design Tokens (Figma). Valor oficial.
 * - "interpolated" → paso faltante de una escala oficial, interpolado. Reemplazar cuando diseño lo apruebe.
 * - "provisional"  → no existe aún en FDS; decisión temporal del sitio. Reemplazar cuando diseño lo apruebe.
 */
export type TokenSource = "figma" | "interpolated" | "provisional";

export interface Token<T = string> {
  value: T;
  source: TokenSource;
}

export type TokenScale<T = string> = Record<string, Token<T>>;

export const t = <T>(value: T, source: TokenSource): Token<T> => ({
  value,
  source,
});
