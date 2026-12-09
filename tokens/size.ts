import { t, type Token } from "./types";

interface Sized {
  value: number;
  use: string;
}
const s = (value: number, use: string): Token<Sized> => t({ value, use }, "figma");

/** Colección "Size" — altos de control, tamaños de icono y áreas interactivas mínimas. */
export const controlSize: Record<string, Token<Sized>> = {
  sm: s(32, "Controles compactos: tablas, toolbars, filtros."),
  md: s(40, "Por defecto: Button, Input, Select."),
  lg: s(48, "Formularios principales y mobile."),
  xl: s(64, "CTAs de marketing y heros."),
};

export const iconSize: Record<string, Token<Sized>> = {
  sm: s(16, "Controles sm y texto xs/sm."),
  md: s(20, "Controles md. Tamaño por defecto."),
  lg: s(24, "Controles lg/xl y uso suelto. Grilla nativa del set."),
};

export const targetSize: Record<string, Token<Sized>> = {
  min: s(24, "Área interactiva mínima (WCAG 2.2 AA, 2.5.8)."),
  touch: s(44, "Área táctil recomendada en mobile."),
};

/** Colección "Border width" */
export const borderWidth: Record<string, Token<Sized>> = {
  none: s(0, "Sin borde."),
  sm: s(1, "Borde estándar: cards, inputs, divisores."),
  md: s(1.5, "Borde con presencia: Button stroke, controles seleccionados."),
  lg: s(2, "Focus ring y acentos (tabs activas, marcadores)."),
};

/** Colección "Opacity" — en % */
export const opacity: Record<string, Token<Sized>> = {
  disabled: s(38, "Componentes deshabilitados."),
  scrim: s(60, "Velo detrás de modales y drawers."),
  duo: s(40, "Capa secundaria de los iconos Duocolor."),
};

/** Colección "Breakpoints" — min-width, mobile first */
export const breakpoints: Record<string, Token<Sized>> = {
  sm: s(640, "Mobile grande / landscape."),
  md: s(768, "Tablet. Aparece la sidebar."),
  lg: s(1024, "Laptop."),
  xl: s(1280, "Desktop. Aparece la tabla de contenidos."),
  "2xl": s(1536, "Desktop ancho."),
};
