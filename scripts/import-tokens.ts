import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Import one-time de la colección "Primitives" de 🌻 FDS Design Tokens.
 *
 *   npx tsx scripts/import-tokens.ts "ruta/a/Light.tokens.json" "ruta/a/Dark.tokens.json"
 *
 * Los archivos salen del panel de Variables de Figma exportados en formato
 * W3C Design Tokens (DTCG): un archivo por modo, misma estructura de claves,
 * cada hoja con { $type: "color", $value: { hex, components, alpha } }.
 *
 * Genera tokens/color.ts — las 12 rampas × 12 pasos + Base, en ambos modos.
 * El resultado queda commiteado; este script existe como procedencia y para
 * re-importar cuando diseño publique cambios en la colección.
 */

const ROOT = join(import.meta.dirname, "..");
const [lightPath, darkPath] = process.argv.slice(2);

if (!lightPath || !darkPath) {
  console.error("uso: tsx scripts/import-tokens.ts <Light.tokens.json> <Dark.tokens.json>");
  process.exit(1);
}

interface ColorToken {
  $type: "color";
  $value: { hex: string; alpha: number };
}
type Group = Record<string, ColorToken>;
type Doc = Record<string, Group | { modeName?: string }>;

/** Orden de rampas en el archivo generado: marca → neutral → semánticas → extendidas */
const RAMPS = [
  "Primary",
  "Grey",
  "Success",
  "Yellow",
  "Danger",
  "Orange",
  "Green",
  "Pink",
  "Blue",
  "Violet",
  "Neon",
] as const;

const read = (p: string): Doc => JSON.parse(readFileSync(p, "utf8")) as Doc;
const light = read(lightPath);
const dark = read(darkPath);

const ramp = (doc: Doc, name: string): Group => {
  const group = doc[name] as Group | undefined;
  if (!group) throw new Error(`falta la rampa "${name}" en el export`);
  return group;
};

const hex = (token: ColorToken, id: string): string => {
  if (token.$value.alpha !== 1) {
    // Nada en Primitives usa alpha hoy; si aparece, mejor fallar que perder el dato
    throw new Error(`${id} tiene alpha ${token.$value.alpha} — el pipeline asume opaco`);
  }
  return token.$value.hex.toLowerCase();
};

const scaleLiteral = (group: Group, rampName: string): string => {
  const steps = Object.keys(group).sort((a, b) => Number(a) - Number(b));
  const rows = steps.map(
    (step) => `  "${step}": t("${hex(group[step], `${rampName}/${step}`)}", "figma"),`,
  );
  return `{\n${rows.join("\n")}\n}`;
};

const blocks: string[] = [];

for (const name of RAMPS) {
  const key = name.toLowerCase();
  const l = ramp(light, name);
  const d = ramp(dark, name);
  const steps = Object.keys(l);
  if (steps.length !== 12) throw new Error(`${name} tiene ${steps.length} pasos, se esperaban 12`);
  for (const step of steps) {
    if (!(step in d)) throw new Error(`${name}/${step} existe en Light pero no en Dark`);
  }
  blocks.push(
    `export const ${key}: TokenScale = ${scaleLiteral(l, name)};\n\n` +
      `export const ${key}Dark: TokenScale = ${scaleLiteral(d, name)};`,
  );
}

// Base — no es una rampa de 12; son 3 constantes de las que solo Background cambia por modo
const baseL = ramp(light, "Base");
const baseD = ramp(dark, "Base");
const baseBlock = `export const base = {
  /** Fondo de lienzo en Figma — el sitio usa Grey/1 como bg, ver \`semantic\` */
  background: t("${hex(baseL.Background, "Base/Background")}", "figma"),
  white: t("${hex(baseL.White, "Base/White")}", "figma"),
  black: t("${hex(baseL.Black, "Base/Black")}", "figma"),
  /** Button/Label & Icons en FDS — texto sobre superficies primary (colección Buttons, no Primitives) */
  onPrimary: t("#fcfdfa", "figma"),
};

export const baseDark = {
  background: t("${hex(baseD.Background, "Base/Background")}", "figma"),
};`;

/** Metadatos de presentación para la página de Fundamentos → Color */
const familiesBlock = `export type RampFamily = "brand" | "neutral" | "semantic" | "extended";

export interface RampMeta {
  name: string;
  family: RampFamily;
  light: TokenScale;
  dark: TokenScale;
  /** Para qué sirve — se muestra al lado del nombre en la doc */
  use: string;
}

export const ramps: RampMeta[] = [
  { name: "Primary", family: "brand", light: primary, dark: primaryDark, use: "Verde de marca. Acciones, enlaces y acentos." },
  { name: "Grey", family: "neutral", light: grey, dark: greyDark, use: "Fondos, bordes y texto. El chrome del producto." },
  { name: "Success", family: "semantic", light: success, dark: successDark, use: "Confirmación, estados válidos." },
  { name: "Yellow", family: "semantic", light: yellow, dark: yellowDark, use: "Advertencia, atención requerida." },
  { name: "Danger", family: "semantic", light: danger, dark: dangerDark, use: "Error, destrucción, bloqueo." },
  { name: "Orange", family: "extended", light: orange, dark: orangeDark, use: "Categorías y visualización de datos." },
  { name: "Green", family: "extended", light: green, dark: greenDark, use: "Categorías y visualización de datos." },
  { name: "Pink", family: "extended", light: pink, dark: pinkDark, use: "Categorías y visualización de datos." },
  { name: "Blue", family: "semantic", light: blue, dark: blueDark, use: "Información, estados neutrales con énfasis." },
  { name: "Violet", family: "extended", light: violet, dark: violetDark, use: "Categorías y visualización de datos." },
  { name: "Neon", family: "extended", light: neon, dark: neonDark, use: "Acentos de alta energía. Usar con moderación." },
];`;

const out = `// GENERADO por scripts/import-tokens.ts desde el export DTCG de la colección
// "Primitives" (🌻 FDS Design Tokens). NO editar a mano: re-correr el import.
//
// 11 rampas × 12 pasos + Base, en modo light y dark. Convención Radix de 12
// pasos: 1–2 fondos de app, 3–5 fondos de componentes, 6–8 bordes,
// 9–10 fondos sólidos, 11–12 texto.
import { t, type TokenScale } from "./types";

${blocks.join("\n\n")}

${baseBlock}

${familiesBlock}
`;

writeFileSync(join(ROOT, "tokens/color.ts"), out);
const total = RAMPS.length * 12 + Object.keys(baseL).length;
console.log(`✓ tokens/color.ts — ${RAMPS.length} rampas × 12 + Base(${Object.keys(baseL).length}) = ${total} variables × 2 modos`);
