import { semantic, type SemanticToken } from "@/tokens";

const groupLabel: Record<string, string> = {
  bg: "Fondos",
  border: "Bordes",
  text: "Texto",
  icon: "Iconos",
  focus: "Foco",
  primary: "Primary — marca",
  neutral: "Neutral",
  success: "Success",
  warning: "Warning",
  danger: "Danger",
  info: "Info",
};

/**
 * Roles semánticos agrupados — el swatch usa la CSS var real, así reacciona al
 * tema. `groups` filtra (p. ej. solo los neutros o solo un rol de color).
 */
export function SemanticTable({ groups }: { groups?: string[] }) {
  const byGroup = new Map<string, [string, SemanticToken][]>();
  for (const entry of Object.entries(semantic)) {
    const group = entry[1].group;
    if (groups && !groups.includes(group)) continue;
    byGroup.set(group, [...(byGroup.get(group) ?? []), entry]);
  }

  return (
    <div className="mt-6 space-y-8">
      {[...byGroup].map(([group, tokens]) => (
        <section key={group}>
          <h3 className="text-md font-medium text-fg">{groupLabel[group] ?? group}</h3>
          <div className="mt-3 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[40rem] table-fixed border-collapse text-sm">
              <colgroup>
                <col className="w-[26%]" />
                <col className="w-[26%]" />
                <col className="w-[13%]" />
                <col />
              </colgroup>
              <thead>
                <tr className="bg-bg-subtle text-left">
                  <th className="px-3 py-2 font-medium text-fg">Figma</th>
                  <th className="px-3 py-2 font-medium text-fg">CSS</th>
                  <th className="px-3 py-2 font-medium text-fg">Primitiva</th>
                  <th className="px-3 py-2 font-medium text-fg">Uso</th>
                </tr>
              </thead>
              <tbody>
                {tokens.map(([role, token]) => (
                  <tr key={role} className="border-t border-border align-top">
                    <td className="whitespace-nowrap px-3 py-2">
                      <span className="flex items-center gap-2">
                        <span
                          aria-hidden
                          className="size-4 shrink-0 rounded-xs border border-border"
                          style={{ backgroundColor: `var(--${role})` }}
                        />
                        <code className="font-mono text-[13px] text-fg">{token.figma}</code>
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2 font-mono text-[13px] text-fg-muted">
                      --{role}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2 font-mono text-[13px] text-fg-muted">
                      {token.ref}
                    </td>
                    <td className="px-3 py-2 text-fg-muted">{token.use}</td>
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
