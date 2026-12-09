import Link from "next/link";
import { componentStatus, type Stage } from "@/registry/status";

const stage: Record<Stage, { label: string; className: string }> = {
  done: { label: "Listo", className: "bg-success-subtle text-success-text" },
  wip: { label: "En progreso", className: "bg-warning-subtle text-warning-text" },
  planned: { label: "Planeado", className: "bg-surface text-fg-muted" },
};

function Pill({ value }: { value: Stage }) {
  const s = stage[value];
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${s.className}`}>
      {s.label}
    </span>
  );
}

export function ComponentStatusTable() {
  const categories = [...new Set(componentStatus.map((c) => c.category))];
  const total = componentStatus.length;
  const count = (key: "figma" | "code" | "docs") => componentStatus.filter((c) => c[key] === "done").length;

  return (
    <div className="mt-6 space-y-8">
      <dl className="grid grid-cols-3 gap-3">
        {([["Figma", "figma"], ["Código", "code"], ["Docs", "docs"]] as const).map(([label, key]) => (
          <div key={key} className="rounded-lg border border-border p-4">
            <dt className="text-xs font-medium uppercase tracking-wide text-fg-subtle">{label}</dt>
            <dd className="mt-1 text-xl font-medium text-fg">
              {count(key)}
              <span className="text-sm text-fg-muted"> / {total} listos</span>
            </dd>
          </div>
        ))}
      </dl>

      {categories.map((category) => (
        <section key={category}>
          <h3 className="text-md font-medium text-fg">{category}</h3>
          <div className="mt-3 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[38rem] table-fixed border-collapse text-sm">
              <colgroup>
                <col className="w-[24%]" />
                <col className="w-[15%]" />
                <col className="w-[15%]" />
                <col className="w-[15%]" />
                <col />
              </colgroup>
              <thead>
                <tr className="bg-bg-subtle text-left">
                  {["Componente", "Figma", "Código", "Docs", "Notas"].map((h) => (
                    <th key={h} className="px-3 py-2 font-medium text-fg">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {componentStatus.filter((c) => c.category === category).map((c) => (
                  <tr key={c.name} className="border-t border-border align-top">
                    <td className="px-3 py-2 font-medium text-fg">
                      {c.href ? (
                        <Link href={c.href} className="text-primary-accent underline decoration-primary-border underline-offset-4 hover:text-primary-accent-hover">
                          {c.name}
                        </Link>
                      ) : c.name}
                    </td>
                    <td className="px-3 py-2"><Pill value={c.figma} /></td>
                    <td className="px-3 py-2"><Pill value={c.code} /></td>
                    <td className="px-3 py-2"><Pill value={c.docs} /></td>
                    <td className="px-3 py-2 text-fg-muted">{c.note ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}
