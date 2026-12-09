import { copyFileSync, existsSync, readFileSync, readdirSync, rmSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

/**
 * Import one-time de la iconografía FDS desde el pack local de Untitled UI
 * PRO (la misma librería que vive en el archivo Figma "🌻 FDS Iconography").
 *
 *   npx tsx scripts/import-icons.ts ["ruta al pack"]
 *
 * Copia los sets "Line icons" y "Duocolor icons" (24×24, stroke 2px,
 * currentColor de fábrica) a public/icons/{line,duocolor}/ aplanando las
 * carpetas de categoría, y genera src/lib/icons-data.json con
 * {name, category, keywords} — los keywords salen del META del .iconjar
 * del pack (tags oficiales de búsqueda).
 *
 * Los SVG quedan commiteados; este script existe como procedencia y para
 * re-importar cuando el equipo actualice la librería.
 */

const ROOT = join(import.meta.dirname, "..");
const PACK =
  process.argv[2] ??
  "/Users/centrodiseno/Downloads/iconos/Untitled UI Icons – PRO (v1.6)";
const PACK_INNER = join(PACK, "Untitled UI Icons – PRO (v1.6)");
const META_PATH = join(PACK, "❖ Untitled UI Icons – PRO (v1.6).iconjar/META");

const SETS: Record<string, string> = {
  line: "Line icons",
  duocolor: "Duocolor icons",
};

// ---- tags oficiales desde el META del iconjar (gzip + JSON) ----
interface MetaDoc {
  groups: Record<string, { name: string }>;
  sets: Record<string, { name: string; parent: string }>;
  items: Record<string, { name: string; parent: string; tags: string }>;
}

const meta = JSON.parse(gunzipSync(readFileSync(META_PATH)).toString()) as MetaDoc;
/** name → tags, por grupo (line/duocolor) y global como fallback */
const tagsByGroup: Record<string, Map<string, string[]>> = {};
const tagsGlobal = new Map<string, string[]>();
for (const item of Object.values(meta.items)) {
  const set = meta.sets[item.parent];
  if (!set) continue;
  const group = meta.groups[set.parent]?.name ?? "";
  const tags = item.tags
    ? item.tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean)
    : [];
  (tagsByGroup[group] ??= new Map()).set(item.name, tags);
  if (!tagsGlobal.has(item.name) && tags.length) tagsGlobal.set(item.name, tags);
}

// ---- copiar SVGs y armar manifest ----
interface IconEntry {
  name: string;
  category: string;
  keywords: string[];
}

const data: Record<string, IconEntry[]> = {};

for (const [set, folder] of Object.entries(SETS)) {
  const srcDir = join(PACK_INNER, folder);
  const outDir = join(ROOT, "public/icons", set);
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });

  const entries: IconEntry[] = [];
  const seen = new Map<string, string>();

  for (const category of readdirSync(srcDir).filter(
    (d) => !d.startsWith(".") && existsSync(join(srcDir, d)) && readdirSync(join(srcDir, d)),
  )) {
    const catDir = join(srcDir, category);
    for (const file of readdirSync(catDir).filter((f) => f.endsWith(".svg"))) {
      const name = file.replace(/\.svg$/, "");
      if (seen.has(name)) {
        console.warn(`[${set}] duplicado: ${name} en ${category} y ${seen.get(name)} — se conserva el primero`);
        continue;
      }
      seen.set(name, category);
      copyFileSync(join(catDir, file), join(outDir, file));
      entries.push({
        name,
        category,
        keywords: tagsByGroup[folder]?.get(name) ?? tagsGlobal.get(name) ?? [],
      });
    }
  }

  data[set] = entries.sort(
    (a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name),
  );
  const sinTags = entries.filter((e) => e.keywords.length === 0).length;
  console.log(`[${set}] ${entries.length} iconos (${sinTags} sin tags)`);
}

writeFileSync(join(ROOT, "src/lib/icons-data.json"), JSON.stringify(data, null, 1));
console.log("→ src/lib/icons-data.json");
