import {
  borderWidth,
  breakpoints,
  controlSize,
  iconSize,
  opacity,
  targetSize,
} from "@/tokens";

const scales = {
  controlSize: { scale: controlSize, figma: "control/", css: "--ds-control-", unit: "px" },
  iconSize: { scale: iconSize, figma: "icon/", css: "--ds-icon-", unit: "px" },
  targetSize: { scale: targetSize, figma: "target/", css: "--ds-target-", unit: "px" },
  borderWidth: { scale: borderWidth, figma: "border-", css: "--ds-border-", unit: "px" },
  opacity: { scale: opacity, figma: "opacity-", css: "--ds-opacity-", unit: "%" },
  breakpoints: { scale: breakpoints, figma: "breakpoint-", css: "--breakpoint-", unit: "px" },
} as const;

/** Tabla de una escala numérica: nombre en Figma ↔ variable CSS ↔ valor ↔ uso. */
export function TokenTable({ scale }: { scale: keyof typeof scales }) {
  const { scale: tokens, figma, css, unit } = scales[scale];
  return (
    <div className="mt-4 overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[36rem] border-collapse text-sm">
        <thead>
          <tr className="bg-bg-subtle text-left">
            <th className="px-3 py-2 font-medium text-fg">Figma</th>
            <th className="px-3 py-2 font-medium text-fg">CSS</th>
            <th className="px-3 py-2 font-medium text-fg">Valor</th>
            <th className="px-3 py-2 font-medium text-fg">Uso</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(tokens).map(([name, { value }]) => (
            <tr key={name} className="border-t border-border align-top">
              <td className="whitespace-nowrap px-3 py-2 font-mono text-[13px] text-fg">{figma}{name}</td>
              <td className="whitespace-nowrap px-3 py-2 font-mono text-[13px] text-fg-muted">{css}{name}</td>
              <td className="whitespace-nowrap px-3 py-2 font-mono text-[13px] text-fg-muted">{value.value}{unit}</td>
              <td className="px-3 py-2 text-fg-muted">{value.use}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
