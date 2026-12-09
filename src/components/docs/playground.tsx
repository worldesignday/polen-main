"use client";

import { useState } from "react";
import { playgrounds } from "@/registry/playgrounds/index";
import type { Control } from "@/registry/playgrounds/types";
import { CopyButton } from "./copy-button";

/**
 * Playground genérico: lee la definición (controles + render + snippet) de
 * registry/playgrounds/<name>.tsx. El snippet se genera del mismo estado que
 * renderiza el preview.
 */
export function Playground({ name }: { name: string }) {
  const def = playgrounds[name];
  if (!def) throw new Error(`Playground "${name}" no existe en registry/playgrounds`);

  const [values, setValues] = useState<Record<string, string | boolean>>(() =>
    Object.fromEntries(Object.entries(def.controls).map(([k, c]) => [k, c.default])),
  );
  const set = (k: string, v: string | boolean) => setValues((prev) => ({ ...prev, [k]: v }));
  const snippet = def.snippet(values as never);
  const entries = Object.entries(def.controls) as [string, Control][];

  return (
    <div className="mt-6 overflow-hidden rounded-lg border border-border">
      <div className="flex min-h-52 items-center justify-center bg-bg p-8 [background-image:radial-gradient(var(--border)_1px,transparent_0)] [background-size:20px_20px]">
        {def.render(values as never)}
      </div>

      <div className="flex flex-wrap items-end gap-4 border-t border-border bg-bg-subtle p-4">
        {entries.map(([key, control]) => {
          const label = control.label ?? key;
          if (control.type === "select") {
            return (
              <div key={key} className="flex flex-col gap-1.5">
                <span className="text-xs font-medium uppercase tracking-wide text-fg-subtle">{label}</span>
                <div className="flex flex-wrap gap-1 rounded-md border border-border bg-bg p-1">
                  {control.options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={values[key] === option}
                      onClick={() => set(key, option)}
                      className={`rounded-sm px-2 py-1 text-xs font-medium transition-colors ${
                        values[key] === option ? "bg-primary-subtle text-primary-text" : "text-fg-muted hover:text-fg"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            );
          }
          if (control.type === "text") {
            return (
              <label key={key} className="flex flex-col gap-1.5">
                <span className="text-xs font-medium uppercase tracking-wide text-fg-subtle">{label}</span>
                <input
                  type="text"
                  value={values[key] as string}
                  onChange={(e) => set(key, e.target.value)}
                  className="h-[30px] w-44 rounded-md border border-border bg-bg px-2 text-sm text-fg"
                />
              </label>
            );
          }
          return (
            <label key={key} className="flex items-center gap-2 pb-1.5 text-sm text-fg-muted">
              <input type="checkbox" checked={values[key] as boolean} onChange={(e) => set(key, e.target.checked)} className="accent-(--primary)" />
              {label}
            </label>
          );
        })}
      </div>

      <div className="group relative border-t border-border bg-bg-subtle">
        <pre className="overflow-x-auto p-4 font-mono text-sm text-fg">
          <code data-playground-snippet>{snippet}</code>
        </pre>
        <CopyButton text={snippet} />
      </div>
    </div>
  );
}
