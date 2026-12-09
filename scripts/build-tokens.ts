/**
 * Genera src/styles/tokens.css desde tokens/ (fuente única de verdad).
 * Se ejecuta automáticamente antes de `next dev` y `next build` (predev/prebuild).
 * No editar tokens.css a mano.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ramps,
  base,
  baseDark,
  semantic,
  fontStack,
  textScale,
  headingScale,
  displayScale,
  fontWeight,
  letterSpacing,
  spacing,
  radius,
  easing,
  duration,
  elevation,
  controlSize,
  iconSize,
  targetSize,
  borderWidth,
  opacity,
  type TokenScale,
  type TypeStep,
  type Token,
} from "../tokens";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const scaleVars = (prefix: string, scale: TokenScale, indent = "  ") =>
  Object.entries(scale)
    .map(([step, token]) => `${indent}--${prefix}-${step}: ${token.value};`)
    .join("\n");

const px = (n: number) => `${n}px`;

const lightPrimitives = [
  ...ramps.map(({ name, light }) => scaleVars(name.toLowerCase(), light)),
  `  --base-background: ${base.background.value};`,
  `  --base-white: ${base.white.value};`,
  `  --base-black: ${base.black.value};`,
  `  --base-on-primary: ${base.onPrimary.value};`,
].join("\n");

const darkPrimitives = [
  ...ramps.map(({ name, dark }) => scaleVars(name.toLowerCase(), dark)),
  `  --base-background: ${baseDark.background.value};`,
].join("\n");

const semanticVars = Object.entries(semantic)
  .map(([role, { ref }]) => `  --${role}: var(--${ref});`)
  .join("\n");

const semanticTheme = Object.keys(semantic)
  .map((role) => `  --color-${role}: var(--${role});`)
  .join("\n");

// Prefijo --type-* (no --text-*) para no colisionar con las claves de @theme de Tailwind
const tierVars = (tier: string, scale: Record<string, Token<TypeStep>>) =>
  Object.entries(scale).flatMap(([name, { value }]) => [
    `  --type-${tier}-${name}: ${px(value.fontSize)};`,
    `  --type-${tier}-${name}--line-height: ${px(value.lineHeight)};`,
  ]);

const typographyVars = [
  `  --font-body: ${fontStack};`,
  ...tierVars("text", textScale),
  ...tierVars("heading", headingScale),
  ...tierVars("display", displayScale),
  ...Object.entries(fontWeight).map(
    ([name, { value }]) => `  --ds-weight-${name}: ${value};`,
  ),
  ...Object.entries(letterSpacing).map(
    ([name, { value }]) => `  --ds-tracking-${name}: ${px(value)};`,
  ),
].join("\n");

const spacingVars = Object.entries(spacing)
  .map(([name, { value }]) => `  --space-${name}: ${px(value)};`)
  .join("\n");

// Prefijo --ds-radius-* porque Tailwind ya define --radius-* en su theme
const radiusVars = Object.entries(radius)
  .map(([name, { value }]) => `  --ds-radius-${name}: ${px(value)};`)
  .join("\n");

// Prefijo --ds-* para no autorreferenciar las claves --ease-*/--duration-* de Tailwind
const motionVars = [
  ...Object.entries(easing).map(
    ([name, { value }]) => `  --ds-ease-${name}: ${value.css};`,
  ),
  ...Object.entries(duration).map(
    ([name, { value }]) => `  --ds-duration-${name}: ${value}ms;`,
  ),
].join("\n");

const sized = (prefix: string, scale: Record<string, Token<{ value: number }>>, unit = "px") =>
  Object.entries(scale).map(([name, { value }]) => `  --ds-${prefix}-${name}: ${value.value}${unit};`);

const sizeVars = [
  ...sized("control", controlSize),
  ...sized("icon", iconSize),
  ...sized("target", targetSize),
  ...sized("border", borderWidth),
  ...Object.entries(opacity).map(([name, { value }]) => `  --ds-opacity-${name}: ${value.value / 100};`),
  ...Object.entries(elevation).map(([name, { value }]) => `  --ds-shadow-${name}: ${value.css};`),
].join("\n");

const css = `/* GENERADO por scripts/build-tokens.ts — NO editar a mano. Fuente: tokens/ */

:root {
${lightPrimitives}

${semanticVars}

${typographyVars}

${spacingVars}

${radiusVars}

${motionVars}

${sizeVars}
}

[data-theme="dark"] {
${darkPrimitives}
}

/* Roles semánticos → utilidades de color de Tailwind (bg-primary, text-fg-muted…).
   La paleta default se elimina: en Polen solo existen los colores del sistema. */
@theme inline {
  --color-*: initial;
${semanticTheme}
}
`;

const out = join(root, "src/styles/tokens.css");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, css);
console.log(`✓ tokens.css generado (${css.split("\n").length} líneas)`);
