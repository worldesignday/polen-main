"use client";

import { useState, type ReactNode } from "react";

/** Tabs Preview/Código — ambos vienen renderizados del server; esto solo alterna. */
export function ExampleTabs({
  preview,
  code,
}: {
  preview: ReactNode;
  code: ReactNode;
}) {
  const [tab, setTab] = useState<"preview" | "code">("preview");

  const tabClass = (active: boolean) =>
    `rounded-md px-2.5 py-1 text-sm font-medium transition-colors ${
      active ? "bg-surface text-fg" : "text-fg-muted hover:text-fg"
    }`;

  return (
    <div className="mt-4">
      <div role="tablist" className="mb-2 flex items-center gap-1">
        <button
          role="tab"
          aria-selected={tab === "preview"}
          className={tabClass(tab === "preview")}
          onClick={() => setTab("preview")}
        >
          Preview
        </button>
        <button
          role="tab"
          aria-selected={tab === "code"}
          className={tabClass(tab === "code")}
          onClick={() => setTab("code")}
        >
          Código
        </button>
      </div>
      <div hidden={tab !== "preview"}>{preview}</div>
      <div hidden={tab !== "code"}>{code}</div>
    </div>
  );
}
