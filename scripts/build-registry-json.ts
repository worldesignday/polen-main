/**
 * Genera el registry instalable con shadcn: public/r/<componente>.json (con el
 * fuente embebido) + public/r/registry.json (índice). Corre en prebuild.
 *
 *   npx shadcn@latest add https://<sitio>/r/button.json
 *
 * Dependencias: los `import "@base-ui/react/…"` se vuelven `dependencies`; los
 * `import "./x"` entre componentes, `registryDependencies` (URLs al mismo
 * registry). Todo aterriza en components/ds/ del proyecto destino, así los
 * imports relativos siguen funcionando.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { siteUrl as site } from "../src/lib/site-url";

const root = join(import.meta.dirname, "..");
const src = join(root, "registry/ds");
const out = join(root, "public/r");
const url = (name: string) => `${site}/r/${name}.json`;

mkdirSync(out, { recursive: true });

const files = readdirSync(src).filter((f) => f.endsWith(".tsx") || f.endsWith(".ts"));
const names = files.map((f) => f.replace(/\.tsx?$/, ""));

// Título y descripción desde el JSDoc de cabecera del componente
const describe = (code: string) => {
  const m = code.match(/\/\*\*\s*\n\s*\*\s*([^\n]+)/);
  return m ? m[1].replace(/\s+—.*$/, "").trim() : undefined;
};

const items = files.map((file) => {
  const name = file.replace(/\.tsx?$/, "");
  const code = readFileSync(join(src, file), "utf8");
  const deps = new Set<string>();
  const regDeps = new Set<string>();
  for (const m of code.matchAll(/from "([^"]+)"/g)) {
    const spec = m[1];
    if (spec.startsWith("./")) {
      const dep = spec.slice(2);
      if (names.includes(dep)) regDeps.add(url(dep));
    } else if (!spec.startsWith("react") && !spec.startsWith("@/")) {
      deps.add(spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0]);
    }
  }
  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type: "registry:ui",
    title: name.replace(/(^|-)(\w)/g, (_, __, c: string) => (c ? " " + c.toUpperCase() : "")).trim(),
    description: describe(code),
    dependencies: [...deps].sort(),
    registryDependencies: [...regDeps].sort(),
    files: [{ path: `registry/ds/${file}`, type: "registry:ui", target: `components/ds/${file}`, content: code }],
  };
  writeFileSync(join(out, `${name}.json`), JSON.stringify(item, null, 2));
  return item;
});

// Templates: páginas completas del registry de ejemplos, instalables como
// bloque → app/<name>/page.tsx con los imports apuntando a components/ds/
const tplDir = join(root, "registry/examples/templates");
const templates = readdirSync(tplDir)
  .filter((f) => f.endsWith(".tsx"))
  .map((file) => {
    const name = file.replace(/\.tsx$/, "");
    const raw = readFileSync(join(tplDir, file), "utf8");
    const regDeps = new Set<string>();
    for (const m of raw.matchAll(/from "@\/registry\/ds\/([^"]+)"/g)) if (names.includes(m[1])) regDeps.add(url(m[1]));
    const item = {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: `template-${name}`,
      type: "registry:block",
      title: `Template ${name.charAt(0).toUpperCase()}${name.slice(1)}`,
      description: describe(raw),
      dependencies: [] as string[],
      registryDependencies: [...regDeps].sort(),
      files: [{ path: `registry/examples/templates/${file}`, type: "registry:page", target: `app/${name}/page.tsx`, content: raw.replace(/@\/registry\/ds\//g, "@/components/ds/") }],
    };
    writeFileSync(join(out, `template-${name}.json`), JSON.stringify(item, null, 2));
    return item;
  });

// Los tokens compilados + su mapeo a utilidades de Tailwind y estilos base
const tokensCss = readFileSync(join(root, "src/styles/tokens.css"), "utf8");
const polenCss = readFileSync(join(root, "src/styles/polen.css"), "utf8");
const tokens = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "tokens",
  type: "registry:file",
  title: "Tokens",
  description: "Variables CSS de Polen (color light/dark, tipografía, spacing, radius, elevación, motion) y su mapeo a utilidades de Tailwind.",
  dependencies: [] as string[],
  registryDependencies: [] as string[],
  files: [
    { path: "src/styles/tokens.css", type: "registry:file", target: "styles/tokens.css", content: tokensCss },
    { path: "src/styles/polen.css", type: "registry:file", target: "styles/polen.css", content: polenCss },
  ],
};
writeFileSync(join(out, "tokens.json"), JSON.stringify(tokens, null, 2));

// Arranque del proyecto: `npx shadcn init <sitio>/r/init.json` escribe el
// components.json que el CLI necesita y trae los tokens. `extends: "none"` evita
// que shadcn meta su propio tema (--primary, --border, --radius…) en globals.css.
const init = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "init",
  type: "registry:style",
  title: "Init",
  description: "Configura el proyecto para Polen: components.json sin el tema de shadcn, más los tokens.",
  extends: "none",
  dependencies: [] as string[],
  registryDependencies: [url("tokens")],
  files: [] as typeof tokens.files,
};
writeFileSync(join(out, "init.json"), JSON.stringify(init, null, 2));

const index = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "polen",
  homepage: site,
  items: [init, tokens, ...items, ...templates].map(({ name, type, title, description, dependencies, registryDependencies, files }) => ({
    name,
    type,
    title,
    description,
    dependencies,
    registryDependencies,
    files: files.map(({ path, type, target }) => ({ path, type, target })),
  })),
};
writeFileSync(join(out, "registry.json"), JSON.stringify(index, null, 2));
console.log(`✓ public/r: ${items.length + templates.length + 2} items del registry (${templates.length} templates)`);
