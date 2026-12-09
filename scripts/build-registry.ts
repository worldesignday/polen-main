/**
 * Genera registry/index.ts recorriendo registry/examples/**. Cada archivo es un
 * ejemplo: se renderiza en vivo y se muestra como código desde el mismo fuente.
 * Corre en predev/prebuild junto con los tokens — no editar index.ts a mano.
 */
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const dir = join(root, "registry/examples");

const pascal = (s: string) => s.replace(/(^|[-/])(\w)/g, (_, __, c: string) => c.toUpperCase());

const entries = readdirSync(dir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((group) =>
    readdirSync(join(dir, group.name))
      .filter((f) => f.endsWith(".tsx"))
      .sort()
      .map((f) => `${group.name}/${f.replace(/\.tsx$/, "")}`),
  )
  .sort();

const out = `// GENERADO por scripts/build-registry.ts — NO editar a mano.
import type { ComponentType } from "react";
${entries.map((e) => `import ${pascal(e)} from "./examples/${e}";`).join("\n")}

/**
 * Registry de ejemplos: cada entrada referencia el componente (se renderiza
 * en vivo) y la ruta de su fuente (se muestra como código). Un solo archivo,
 * dos vistas — el preview y el snippet no pueden divergir.
 */
export const examples: Record<string, { component: ComponentType; file: string }> = {
${entries.map((e) => `  "${e}": { component: ${pascal(e)}, file: "registry/examples/${e}.tsx" },`).join("\n")}
};
`;

writeFileSync(join(root, "registry/index.ts"), out);

// Playgrounds: un archivo por componente en registry/playgrounds, indexados por nombre
const pgDir = join(root, "registry/playgrounds");
const pgs = readdirSync(pgDir)
  .filter((f) => f.endsWith(".tsx"))
  .map((f) => f.replace(/\.tsx$/, ""))
  .sort();
const pgOut = `// GENERADO por scripts/build-registry.ts — NO editar a mano.
import type { PlaygroundDef } from "./types";
${pgs.map((n) => `import ${pascal(n)} from "./${n}";`).join("\n")}

export const playgrounds: Record<string, PlaygroundDef> = {
${pgs.map((n) => `  "${n}": ${pascal(n)},`).join("\n")}
};
`;
writeFileSync(join(pgDir, "index.ts"), pgOut);
console.log(`✓ registry/playgrounds/index.ts generado (${pgs.length} playgrounds)`);
console.log(`✓ registry/index.ts generado (${entries.length} ejemplos)`);
