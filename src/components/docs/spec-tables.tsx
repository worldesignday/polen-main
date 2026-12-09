import type { ReactNode } from "react";
import { semantic } from "@/tokens";

/** nombre de variable en Figma → nombre de CSS var (sin --) */
const cssVarOf = Object.fromEntries(Object.entries(semantic).map(([css, t]) => [t.figma, css]));

function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-lg border border-border">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-bg-subtle text-left">
            {head.map((h) => (
              <th key={h} className="whitespace-nowrap px-3 py-2 font-medium text-fg">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

const cell = "px-3 py-2 align-top";

function TokenChip({ token }: { token?: string }) {
  if (!token) return <span className="text-fg-subtle">—</span>;
  // Solo los roles de la colección Semantic llevan swatch; spacing, radius, etc. van sin él
  const cssVar = cssVarOf[token];
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      {cssVar && (
        <span aria-hidden className="size-3 shrink-0 rounded-xxs border border-border" style={{ backgroundColor: `var(--${cssVar})` }} />
      )}
      <code className="font-mono text-[12.5px] text-fg">{token}</code>
    </span>
  );
}

export interface TokenUsageRow {
  part: string;
  property: string;
  default?: string;
  hover?: string;
  pressed?: string;
  note?: string;
}

/** Qué token consume cada parte del componente en cada estado. Nombres = variables de Figma. */
export function TokenUsage({ rows, states = true }: { rows: TokenUsageRow[]; states?: boolean }) {
  return (
    <Table head={states ? ["Parte", "Propiedad", "Default", "Hover", "Pressed"] : ["Parte", "Propiedad", "Token"]}>
      {rows.map((r) => (
        <tr key={r.part + r.property} className="border-t border-border">
          <td className={`${cell} font-medium text-fg`}>{r.part}</td>
          <td className={`${cell} text-fg-muted`}>{r.property}</td>
          <td className={cell}><TokenChip token={r.default} /></td>
          {states && <td className={cell}><TokenChip token={r.hover} /></td>}
          {states && <td className={cell}><TokenChip token={r.pressed} /></td>}
        </tr>
      ))}
    </Table>
  );
}

export interface FigmaPropRow {
  figma: string;
  values: string;
  code: string;
  note?: string;
}

/** Propiedad del componente en Figma ↔ prop en código. */
export function FigmaProps({ rows }: { rows: FigmaPropRow[] }) {
  return (
    <Table head={["Propiedad en Figma", "Valores", "En código", "Nota"]}>
      {rows.map((r) => (
        <tr key={r.figma} className="border-t border-border">
          <td className={`${cell} whitespace-nowrap font-medium text-fg`}>{r.figma}</td>
          <td className={`${cell} text-fg-muted`}>{r.values}</td>
          <td className={cell}><code className="font-mono text-[12.5px] text-primary-text">{r.code}</code></td>
          <td className={`${cell} text-fg-muted`}>{r.note ?? "—"}</td>
        </tr>
      ))}
    </Table>
  );
}

export interface KeyboardRow {
  keys: string[];
  action: string;
}

export function KeyboardTable({ rows }: { rows: KeyboardRow[] }) {
  return (
    <Table head={["Tecla", "Qué hace"]}>
      {rows.map((r) => (
        <tr key={r.keys.join("+")} className="border-t border-border">
          <td className={`${cell} whitespace-nowrap`}>
            {r.keys.map((k) => (
              <kbd key={k} className="mr-1 rounded-xs border border-border bg-bg-subtle px-1.5 py-0.5 font-mono text-[12px] text-fg shadow-xs">
                {k}
              </kbd>
            ))}
          </td>
          <td className={`${cell} text-fg-muted`}>{r.action}</td>
        </tr>
      ))}
    </Table>
  );
}

const calloutStyle = {
  info: "border-info-border bg-info-faint",
  success: "border-success-border bg-success-faint",
  warning: "border-warning-border bg-warning-faint",
  danger: "border-danger-border bg-danger-faint",
} as const;

export function Callout({ type = "info", title, children }: { type?: keyof typeof calloutStyle; title?: string; children: ReactNode }) {
  return (
    <aside className={`mt-4 rounded-lg border p-4 text-sm leading-6 text-fg-muted [&>p]:mt-0 ${calloutStyle[type]}`}>
      {title && <p className="mb-1 font-medium text-fg">{title}</p>}
      {children}
    </aside>
  );
}
