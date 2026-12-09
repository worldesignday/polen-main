import { elevation } from "@/tokens";

export function ElevationScale() {
  return (
    <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 rounded-lg border border-border bg-bg-subtle p-6 sm:grid-cols-3">
      {Object.entries(elevation).map(([name, { value }]) => (
        <div key={name}>
          <div
            className="flex h-24 items-center justify-center rounded-xl bg-bg-elevated"
            style={{ boxShadow: `var(--ds-shadow-${name})` }}
          >
            <code className="font-mono text-[13px] text-fg">{name}</code>
          </div>
          <p className="mt-3 text-xs leading-5 text-fg-muted">{value.use}</p>
        </div>
      ))}
    </div>
  );
}
