export interface PropRow {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-lg border border-border">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-bg-subtle text-left">
            <th className="px-3 py-2 font-medium text-fg">Prop</th>
            <th className="px-3 py-2 font-medium text-fg">Tipo</th>
            <th className="px-3 py-2 font-medium text-fg">Default</th>
            <th className="px-3 py-2 font-medium text-fg">Descripción</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-t border-border align-top">
              <td className="px-3 py-2">
                <code className="font-mono text-[13px] text-fg">{row.name}</code>
              </td>
              <td className="px-3 py-2">
                <code className="font-mono text-[13px] text-primary-active">
                  {row.type}
                </code>
              </td>
              <td className="px-3 py-2 font-mono text-[13px] text-fg-muted">
                {row.default ?? "—"}
              </td>
              <td className="px-3 py-2 text-fg-muted">{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
