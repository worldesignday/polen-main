import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

interface Row {
  set: string;
  page: string;
  url: string;
  component: string;
  source: string;
  template: string;
}

/**
 * Índice Figma ↔ código: una fila por template de Code Connect (figma/*.figma.ts),
 * con el nombre del set según el snapshot figma/components.json. Server component.
 */
export function CodeConnectTable() {
  const dir = join(process.cwd(), "figma");
  const snapshot = JSON.parse(readFileSync(join(dir, "components.json"), "utf8")) as { components: Record<string, { name: string; page: string }> };
  const rows: Row[] = readdirSync(dir)
    .filter((f) => f.endsWith(".figma.ts"))
    .map((template) => {
      const src = readFileSync(join(dir, template), "utf8");
      const get = (key: string) => new RegExp(`^// ${key}=(.+)$`, "m").exec(src)?.[1].trim() ?? "";
      const url = get("url");
      const m = /node-id=(\d+)-(\d+)/.exec(url);
      const comp = m ? snapshot.components[`${m[1]}:${m[2]}`] : undefined;
      return { set: comp?.name ?? template, page: comp?.page ?? "", url, component: get("component"), source: get("source"), template };
    })
    .sort((a, b) => a.page.localeCompare(b.page, "es") || a.set.localeCompare(b.set, "es"));

  const cell = "px-3 py-2 align-top";
  return (
    <div className="mt-4 overflow-x-auto rounded-lg border border-border">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-bg-subtle text-left">
            {["Set en Figma", "Página", "En código", "Template"].map((h) => (
              <th key={h} className="whitespace-nowrap px-3 py-2 font-medium text-fg">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.template} className="border-t border-border">
              <td className={`${cell} whitespace-nowrap font-medium`}>
                <a href={r.url} target="_blank" rel="noreferrer" className="text-fg underline decoration-border underline-offset-4 hover:decoration-fg">
                  {r.set}
                </a>
              </td>
              <td className={`${cell} whitespace-nowrap text-fg-muted`}>{r.page}</td>
              <td className={cell}>
                <code className="font-mono text-[12.5px] text-primary-text">{r.component}</code>
                <span className="block text-xs text-fg-subtle">{r.source}</span>
              </td>
              <td className={`${cell} whitespace-nowrap`}>
                <code className="font-mono text-[12.5px] text-fg-muted">figma/{r.template}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
