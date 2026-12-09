"use client";

import { useState } from "react";
import { spacing } from "@/tokens";
import { SourceBadge } from "./source-badge";

export function SpacingScale() {
  const entries = Object.entries(spacing);
  const [selected, setSelected] = useState("md");
  const max = Math.max(...entries.map(([, t]) => t.value));
  const gap = spacing[selected].value;

  return (
    <div className="mt-6 space-y-6">
      <div className="overflow-hidden rounded-lg border border-border">
        {entries.map(([name, token]) => {
          const active = name === selected;
          return (
            <button
              key={name}
              type="button"
              onClick={() => setSelected(name)}
              aria-pressed={active}
              className={`flex w-full items-center gap-4 border-b border-border px-4 py-2.5 text-left transition-colors last:border-b-0 ${
                active ? "bg-primary-subtle" : "hover:bg-bg-subtle"
              }`}
            >
              <code className="w-12 shrink-0 font-mono text-[13px] text-fg">
                {name}
              </code>
              <span className="w-12 shrink-0 font-mono text-[13px] text-fg-muted">
                {token.value}px
              </span>
              <span className="flex-1">
                <span
                  className={`block h-4 rounded-sm transition-all ${
                    active ? "bg-primary" : "bg-primary-border"
                  }`}
                  style={{ width: `${(token.value / max) * 100}%` }}
                />
              </span>
              <SourceBadge source={token.source} />
            </button>
          );
        })}
      </div>

      {/* Demo en vivo del token seleccionado */}
      <div className="rounded-lg border border-border bg-bg-subtle p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-fg-subtle">
            gap en vivo
          </span>
          <code className="font-mono text-sm text-fg">
            spacing-{selected} · {gap}px
          </code>
        </div>
        <div className="mt-4 flex" style={{ gap }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-16 flex-1 rounded-md border border-primary-border bg-primary-subtle transition-all"
            />
          ))}
        </div>
        <p className="mt-3 text-xs text-fg-subtle">
          Elegí un token de la escala para verlo aplicado como separación real.
        </p>
      </div>
    </div>
  );
}
