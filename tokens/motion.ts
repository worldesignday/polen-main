import { t, type Token } from "./types";

/**
 * Motion FDS. Las duraciones viven en la colección "Motion" de Figma; los
 * easings son provisionales (Figma no tiene tipo de variable para curvas).
 * Cada easing lleva su curva CSS y su equivalente GSAP para que ambos mundos
 * usen exactamente la misma física.
 */

export interface EasingToken {
  /** cubic-bezier para CSS transitions/animations */
  css: string;
  /** ease equivalente en GSAP */
  gsap: string;
}

export const easing: Record<string, Token<EasingToken>> = {
  /** Elementos que entran a escena — desacelera fuerte al final */
  enter: t(
    { css: "cubic-bezier(0.165, 0.84, 0.44, 1)", gsap: "power3.out" },
    "provisional",
  ),
  /** Elementos que salen — acelera, sale rápido sin distraer */
  exit: t(
    { css: "cubic-bezier(0.55, 0.055, 0.675, 0.19)", gsap: "power2.in" },
    "provisional",
  ),
  /** Reacomodos y movimiento entre posiciones visibles */
  move: t(
    { css: "cubic-bezier(0.455, 0.03, 0.515, 0.955)", gsap: "power2.inOut" },
    "provisional",
  ),
  /** Énfasis con overshoot — usar con moderación (confirmaciones, badges) */
  emphasis: t(
    { css: "cubic-bezier(0.68, -0.55, 0.265, 1.55)", gsap: "back.out(1.7)" },
    "provisional",
  ),
};

/** Duraciones en ms. Regla: más grande el elemento, más larga la duración. */
export const duration: Record<string, Token<number>> = {
  instant: t(100, "figma"),
  fast: t(200, "figma"),
  base: t(300, "figma"),
  slow: t(500, "figma"),
  slower: t(800, "figma"),
};
