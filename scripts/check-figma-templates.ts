/**
 * Valida los templates de Code Connect (figma/*.figma.ts) sin necesitar Figma.
 *
 * Para cada template:
 *   1. registra qué propiedades consulta (getString / getBoolean / getEnum / getInstanceSwap)
 *      y las contrasta con figma/components.json: existen, son del tipo correcto y cada
 *      getEnum mapea TODAS las opciones de la variante (ni una de más ni una de menos);
 *   2. exige que toda propiedad del set esté leída o declarada en `// figma-ignore: …`;
 *   3. lo ejecuta con cada combinación de variantes (booleanos todos en false, todos en
 *      true y de a uno) y rechaza snippets con `undefined` o `[object Object]`;
 *   4. con --tsc, compila los templates con los tipos oficiales y escribe los snippets
 *      únicos en figma/.check/snippets.tsx para compilarlos contra registry/ds.
 *
 *   npx tsx scripts/check-figma-templates.ts [--tsc]      (npm run figma:check)
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

// Bajo vitest (jsdom) new URL() es la de jsdom y fileURLToPath la rechaza: se usa el string
const root = import.meta.url.startsWith("file:") ? join(dirname(fileURLToPath(import.meta.url)), "..") : process.cwd();
const dir = join(root, "figma");

type PropType = "TEXT" | "BOOLEAN" | "INSTANCE_SWAP" | "VARIANT";
interface SnapshotProp {
  name: string;
  type: PropType;
  options?: string[];
}
interface Snapshot {
  components: Record<string, { name: string; page: string; key: string; props: string[] }>;
}
interface Read {
  name: string;
  type: PropType;
  options?: string[];
}
type Values = Record<string, string | boolean>;
export interface Problem {
  file: string;
  message: string;
}
interface TemplateResult {
  example: unknown;
  imports?: unknown;
  id?: unknown;
  metadata?: { nestable?: unknown };
}

// ---------------------------------------------------------------------------
// Snapshot y cabecera de cada template

function parseProps(list: string[]): SnapshotProp[] {
  return list.map((p) => {
    const m = /^(.+?):(TEXT|BOOLEAN|INSTANCE_SWAP|VARIANT)(?:=(.*))?$/.exec(p);
    if (!m) throw new Error(`Prop inválida en components.json: ${p}`);
    return { name: m[1], type: m[2] as PropType, options: m[3]?.split("|") };
  });
}

function parseHeader(src: string) {
  const get = (key: string) => new RegExp(`^// ${key}=(.+)$`, "m").exec(src)?.[1].trim();
  const nodeMatch = /node-id=(\d+)-(\d+)/.exec(get("url") ?? "");
  const ignoreLine = /^\/\/ figma-ignore:\s*(.+)$/m.exec(src)?.[1] ?? "";
  // "A, B (motivo, con comas), C" → [A, B, C]
  const ignore = ignoreLine
    .replace(/\([^)]*\)/g, "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return { node: nodeMatch ? `${nodeMatch[1]}:${nodeMatch[2]}` : "", source: get("source") ?? "", component: get("component") ?? "", ignore };
}

// ---------------------------------------------------------------------------
// Mock del runtime de Code Connect: solo nos importa el texto que produce figma.code

class Code {
  constructor(public code: string) {}
}
const render = (v: unknown): string => {
  if (v === undefined) return "undefined";
  if (v === null) return "null";
  if (v instanceof Code) return v.code;
  if (Array.isArray(v)) return v.map(render).join("");
  if (typeof v === "object") return "[object Object]";
  return String(v);
};
const tag = (strings: TemplateStringsArray, ...values: unknown[]) => new Code(strings.reduce((acc, s, i) => acc + s + (i < values.length ? render(values[i]) : ""), ""));

/** Textos de muestra por nombre de prop: pick 0 y pick 1 ejercitan ramas distintas (números, fechas, meses) */
const TEXT_SAMPLES: Record<string, [string, string]> = {
  Value: ["60", "27/10/2026"],
  Month: ["octubre de 2026", "Mes"],
  Count: ["+3", "+12"],
  Shortcut: ["⌘N", "⌘⇧P"],
  Number: ["01", "2"],
};

/** Capas que findLayers puede encontrar: nombres que usan los templates compuestos */
const POOL_INSTANCES = [".Breadcrumb item", ".Tab item", ".Accordion item", "Item", "Item 1", "Sub-item", "Link", "Legal link", "Menu trigger", "Header 1", "Header 2", "Step 1", "Step 2", "Avatar 1", "Destructive item", "Cell 1"];
const POOL_TEXTS = ["Title", "Group label", "Description"];
let ALL_IDS: string[] = [];

type Pick = 0 | 1;
const textHandle = (name: string) => ({ type: "TEXT", name, textContent: `Texto ${name}` });

/** pick 0 = primera opción / booleanos false; pick 1 = última opción / booleanos true */
function instanceHandle(name: string, values: Values | null, pick: Pick, reads: Read[] | null, ccId = ""): Record<string, unknown> {
  const value = (prop: string) => (values && prop in values ? values[prop] : undefined);
  const nested = (n: string, p: Pick = pick, id = "") => instanceHandle(n, null, p, null, id);
  return {
    type: "INSTANCE",
    name,
    id: "0:0",
    symbolId: "0:0",
    children: [],
    properties: {},
    codeConnectId: () => ccId || null,
    hasCodeConnect: () => true,
    getString(prop: string) {
      reads?.push({ name: prop, type: "TEXT" });
      const v = value(prop);
      if (typeof v === "string") return v;
      return TEXT_SAMPLES[prop]?.[pick] ?? `Texto ${prop}`;
    },
    getBoolean(prop: string, mapping?: Record<string, unknown>) {
      reads?.push({ name: prop, type: "BOOLEAN" });
      const v = value(prop);
      const b = typeof v === "boolean" ? v : pick === 1;
      return mapping ? mapping[String(b)] : b;
    },
    getEnum(prop: string, mapping: Record<string, unknown>) {
      const keys = Object.keys(mapping);
      reads?.push({ name: prop, type: "VARIANT", options: keys });
      const v = value(prop);
      const key = typeof v === "string" ? v : keys[pick === 0 ? 0 : keys.length - 1];
      return key in mapping ? mapping[key] : undefined;
    },
    getInstanceSwap(prop: string) {
      reads?.push({ name: prop, type: "INSTANCE_SWAP" });
      return nested(prop);
    },
    getSlot: () => undefined,
    getPropertyValue: (prop: string) => value(prop) ?? "",
    findInstance: (layer: string) => nested(layer),
    findText: (layer: string) => textHandle(layer),
    findConnectedInstance: (id: string) => nested(id, pick, id),
    findConnectedInstances: (fn: (n: unknown) => boolean) => ALL_IDS.flatMap((id) => [nested(id, 0, id), nested(id, 1, id)]).filter(fn),
    findLayers: (fn: (n: unknown) => boolean) => [...POOL_TEXTS.map(textHandle), ...POOL_INSTANCES.flatMap((n) => [nested(n, 0), nested(n, 1)])].filter(fn),
    executeTemplate: () => ({ example: new Code("<Icon />"), metadata: { props: {} } }),
  };
}

function compile(src: string) {
  return ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText;
}

function run(js: string, values: Values, pick: Pick, reads: Read[] | null): TemplateResult {
  const selectedInstance = instanceHandle("root", values, pick, reads);
  const figma = { selectedInstance, currentLayer: selectedInstance, code: tag, tsx: tag, html: tag, swift: tag, kotlin: tag, properties: {}, helpers: {}, value: (raw: unknown) => raw };
  const mod = { exports: {} as Record<string, unknown> };
  const fn = new Function("require", "exports", "module", js);
  fn(
    (name: string) => {
      if (name !== "figma") throw new Error(`require("${name}") no está permitido en un template`);
      return figma;
    },
    mod.exports,
    mod,
  );
  return (mod.exports.default ?? mod.exports) as TemplateResult;
}

/** Todas las combinaciones de variantes × (booleanos en false | en true), más cada booleano solo */
function combos(props: SnapshotProp[]): { values: Values; pick: Pick }[] {
  const booleans = props.filter((p) => p.type === "BOOLEAN").map((p) => p.name);
  let variants: Values[] = [{}];
  for (const v of props.filter((p) => p.type === "VARIANT")) variants = variants.flatMap((c) => v.options!.map((o) => ({ ...c, [v.name]: o })));
  const withBools = (c: Values, on: boolean) => ({ ...c, ...Object.fromEntries(booleans.map((b) => [b, on])) });
  const out: { values: Values; pick: Pick }[] = [];
  for (const c of variants) out.push({ values: withBools(c, false), pick: 0 }, { values: withBools(c, true), pick: 1 });
  for (const b of booleans) out.push({ values: { ...withBools(variants[0], false), [b]: true }, pick: 0 });
  return out;
}

// ---------------------------------------------------------------------------

export interface Report {
  problems: Problem[];
  templates: number;
  runs: number;
  fixtures: { file: string; imports: string[]; snippets: string[] }[];
}

export function validateTemplates(): Report {
  const snapshot = JSON.parse(readFileSync(join(dir, "components.json"), "utf8")) as Snapshot;
  const files = readdirSync(dir).filter((f) => f.endsWith(".figma.ts")).sort();
  const problems: Problem[] = [];
  const fixtures: Report["fixtures"] = [];
  const ids = new Map<string, string>();
  let runs = 0;

  // Primero los ids, para que findConnectedInstances pueda simular hijos conectados
  ALL_IDS = files.map((f) => /id:\s*"([^"]+)"/.exec(readFileSync(join(dir, f), "utf8"))?.[1] ?? "").filter(Boolean);

  for (const file of files) {
    const src = readFileSync(join(dir, file), "utf8");
    const bad = (message: string) => problems.push({ file, message });
    const header = parseHeader(src);
    if (/\.figma\.tsx$/.test(file) || /figma\.connect\(/.test(src)) bad("debe ser un template parserless (.figma.ts con figma.code), no figma.connect()");
    const comp = snapshot.components[header.node];
    if (!comp) {
      bad(`el node-id de la cabecera (${header.node || "sin url"}) no está en figma/components.json`);
      continue;
    }
    if (!existsSync(join(root, header.source))) bad(`source no existe: ${header.source}`);
    else if (!new RegExp(`^export (function|const) ${header.component}\\b`, "m").test(readFileSync(join(root, header.source), "utf8"))) bad(`${header.source} no exporta "${header.component}"`);

    const props = parseProps(comp.props);
    const byName = new Map(props.map((p) => [p.name, p]));
    const js = compile(src);
    const reads: Read[] = [];
    const snippets = new Set<string>();
    const imports = new Set<string>();
    let id = "";
    let first = true;
    for (const combo of combos(props)) {
      let result: TemplateResult;
      try {
        result = run(js, combo.values, combo.pick, reads);
      } catch (e) {
        bad(`falla al ejecutarse con ${JSON.stringify(combo.values)}: ${(e as Error).message}`);
        break;
      }
      runs++;
      const code = render(result.example);
      if (/\bundefined\b|\[object Object\]|\bNaN\b/.test(code)) {
        bad(`snippet con valor sin resolver para ${JSON.stringify(combo.values)}:\n${code}`);
        break;
      }
      snippets.add(code);
      if (first) {
        first = false;
        id = typeof result.id === "string" ? result.id : "";
        if (!id) bad("export default sin `id`");
        else if (ids.has(id)) bad(`id "${id}" repetido (también en ${ids.get(id)})`);
        else ids.set(id, file);
        if (!Array.isArray(result.imports) || !result.imports.every((i) => typeof i === "string")) bad("`imports` debe ser un array de strings");
        if (typeof result.metadata?.nestable !== "boolean") bad("`metadata.nestable` debe ser boolean");
      }
      if (Array.isArray(result.imports)) for (const i of result.imports) if (typeof i === "string") imports.add(i);
    }

    // Lecturas vs. snapshot
    const seen = new Map<string, Read>();
    for (const r of reads) {
      const prev = seen.get(r.name);
      if (!prev) seen.set(r.name, r);
      else if (r.options) prev.options = [...new Set([...(prev.options ?? []), ...r.options])];
    }
    for (const r of seen.values()) {
      const p = byName.get(r.name);
      if (!p) bad(`lee "${r.name}", que no existe en el set de Figma`);
      else if (p.type !== r.type) bad(`lee "${r.name}" como ${r.type} pero en Figma es ${p.type}`);
      else if (p.type === "VARIANT") {
        const missing = p.options!.filter((o) => !r.options!.includes(o));
        const extra = r.options!.filter((o) => !p.options!.includes(o));
        if (missing.length) bad(`getEnum("${r.name}") no mapea: ${missing.join(", ")}`);
        if (extra.length) bad(`getEnum("${r.name}") mapea opciones que no existen: ${extra.join(", ")}`);
      }
      if (header.ignore.includes(r.name)) bad(`"${r.name}" está en figma-ignore pero el template la lee`);
    }
    for (const name of header.ignore) if (!byName.has(name)) bad(`figma-ignore menciona "${name}", que no existe en el set`);
    for (const p of props) if (!seen.has(p.name) && !header.ignore.includes(p.name)) bad(`no mapea "${p.name}" (${p.type}): leela o declarala en // figma-ignore`);

    fixtures.push({ file, imports: [...imports], snippets: [...snippets] });
  }
  return { problems, templates: files.length, runs, fixtures };
}

// ---------------------------------------------------------------------------
// Fixture: todos los snippets únicos, compilados con tsc contra registry/ds

const PRELUDE = `// GENERADO por scripts/check-figma-templates.ts — no editar
import { ArrowUpRight as Icon } from "@/registry/ds/icons";
const Logo = () => null;
const page = 1;
const count = 10;
const setPage = (_: number) => {};
const options = [{ label: "A", value: "a" }];
const files: File[] = [];
const setFiles = (_: File[]) => {};
const date: Date | null = null;
const setDate = (_: Date | null) => {};
const range: { from: Date | null; to: Date | null } = { from: null, to: null };
const setRange = (_: typeof range) => {};
declare const toast: ReturnType<typeof useToast>;
void [Icon, Logo, page, count, setPage, options, files, setFiles, date, setDate, range, setRange, toast];
`;

export function writeFixture(fixtures: Report["fixtures"]) {
  const checkDir = join(dir, ".check");
  mkdirSync(checkDir, { recursive: true });
  const importMap = new Map<string, Set<string>>();
  const addImport = (line: string) => {
    const m = /^import \{([^}]+)\} from "([^"]+)"/.exec(line);
    if (!m) return;
    const mod = m[2].replace("@/components/ds/", "@/registry/ds/");
    const set = importMap.get(mod) ?? new Set<string>();
    for (const name of m[1].split(",").map((s) => s.trim()).filter(Boolean)) set.add(name);
    importMap.set(mod, set);
  };
  addImport('import { useToast } from "@/registry/ds/toast"');
  const body: string[] = [];
  let n = 0;
  for (const f of fixtures) {
    f.imports.forEach(addImport);
    for (const code of f.snippets) {
      // Los comentarios-placeholder {/* … */} se vuelven un elemento para que children obligatorios compilen
      const jsx = code.replace(/\{\/\*[^]*?\*\/\}/g, "<span />");
      body.push(`// ${f.file}\nexport const s${++n} = (\n${jsx}\n);\n`);
    }
  }
  const imports = [...importMap].map(([mod, names]) => `import { ${[...names].sort().join(", ")} } from "${mod}";`).join("\n");
  writeFileSync(join(checkDir, "snippets.tsx"), `${PRELUDE}${imports}\n\n${body.join("\n")}`);
  writeFileSync(
    join(checkDir, "tsconfig.json"),
    JSON.stringify({ extends: "../../tsconfig.json", compilerOptions: { noEmit: true, incremental: false, types: ["react", "node"] }, include: ["snippets.tsx"], exclude: [] }, null, 2),
  );
  return { checkDir, snippets: n };
}

function tsc(project: string) {
  try {
    execFileSync(join(root, "node_modules/.bin/tsc"), ["-p", project], { stdio: "pipe", encoding: "utf8" });
    return "";
  } catch (e) {
    const err = e as { stdout?: string; stderr?: string };
    return `${err.stdout ?? ""}${err.stderr ?? ""}`.trim() || "tsc falló";
  }
}

function main() {
  const withTsc = process.argv.includes("--tsc");
  const report = validateTemplates();
  for (const p of report.problems) console.error(`✗ ${p.file}: ${p.message}`);
  console.log(`${report.templates} templates · ${report.runs} ejecuciones · ${report.problems.length} problemas`);
  let failed = report.problems.length > 0;
  if (withTsc) {
    const own = tsc(join(dir, "tsconfig.json"));
    if (own) {
      failed = true;
      console.error(`✗ los templates no compilan con @figma/code-connect/figma-types:\n${own}`);
    } else console.log("✓ templates compilan con los tipos oficiales");
    const { checkDir, snippets } = writeFixture(report.fixtures);
    const out = tsc(checkDir);
    if (out) {
      failed = true;
      console.error(`✗ snippets que no compilan contra registry/ds:\n${out}`);
    } else console.log(`✓ ${snippets} snippets únicos compilan contra registry/ds`);
  }
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] && /check-figma-templates/.test(process.argv[1])) main();
