import { radius } from "@/tokens";
import { SourceBadge } from "./source-badge";

export function RadiusScale() {
  return (
    <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
      {Object.entries(radius).map(([name, token]) => (
        <div key={name} className="rounded-lg border border-border p-3">
          <div className="flex h-20 items-center justify-center rounded-md bg-bg-subtle">
            <span
              aria-hidden
              className="block size-14 border-2 border-primary bg-primary-subtle"
              style={{ borderRadius: `var(--ds-radius-${name})` }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <code className="font-mono text-[13px] text-fg">{name}</code>
            <span className="font-mono text-[13px] text-fg-muted">
              {name === "full" ? "pill" : `${token.value}px`}
            </span>
          </div>
          <div className="mt-2">
            <SourceBadge source={token.source} />
          </div>
        </div>
      ))}
    </div>
  );
}
