// Reescribe enlaces internos /docs/… a la arquitectura por capas (uso único de la migración).
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { legacyRoutes } from "../redirects.mjs";

const roots = process.argv.slice(2);
const exts = /\.(mdx?|tsx?|json)$/;
let changed = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (exts.test(name)) rewrite(p);
  }
}

function rewrite(file) {
  const src = readFileSync(file, "utf8");
  let out = src;
  for (const [from, to] of legacyRoutes) {
    // Solo rutas relativas al sitio: no precedidas por letra, número o "/" (evita /og/docs y dominios)
    const re = new RegExp(`(?<![\\w/.-])${from.replace(/[/-]/g, "\\$&")}(?=[/"'#)\\s\`]|$)`, "g");
    out = out.replace(re, to);
  }
  if (out !== src) {
    writeFileSync(file, out);
    changed++;
    console.log("✎", file);
  }
}

roots.forEach(walk);
console.log(`${changed} archivos actualizados`);
