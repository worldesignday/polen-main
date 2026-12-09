"use client";

import { Children, useEffect, useId, useState, type ReactNode } from "react";

/**
 * Pestañas de página de componente (Uso · Specs · Código · Accesibilidad).
 * Todo el contenido llega renderizado del server; esto solo alterna `hidden`.
 * Si el hash apunta a un heading que vive en una pestaña oculta (TOC, ⌘K,
 * link compartido), se activa esa pestaña antes de hacer scroll.
 */
export function DocTabs({ labels, children }: { labels: string[]; children: ReactNode }) {
  const panels = Children.toArray(children);
  const [active, setActive] = useState(0);
  const uid = useId();

  useEffect(() => {
    const reveal = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const panel = document.getElementById(id)?.closest<HTMLElement>("[data-doc-tab]");
      if (!panel) return;
      setActive(Number(panel.dataset.docTab));
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);

  return (
    <div className="mt-8">
      <div
        role="tablist"
        aria-label="Secciones del componente"
        className="sticky top-14 z-10 -mx-1 flex gap-1 overflow-x-auto border-b border-border bg-bg px-1"
        onKeyDown={(e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          const next = (active + (e.key === "ArrowRight" ? 1 : -1) + labels.length) % labels.length;
          setActive(next);
          document.getElementById(`${uid}-tab-${next}`)?.focus();
        }}
      >
        {labels.map((label, i) => (
          <button
            key={label}
            id={`${uid}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${uid}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`-mb-px whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors ${
              i === active
                ? "border-primary text-fg"
                : "border-transparent text-fg-muted hover:text-fg"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {panels.map((panel, i) => (
        <div
          key={i}
          id={`${uid}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${i}`}
          data-doc-tab={i}
          hidden={i !== active}
          className="[&>*:first-child]:mt-8"
        >
          {panel}
        </div>
      ))}
    </div>
  );
}

/** Marcador de panel — existe para que el MDX se lea bien; DocTabs hace el trabajo. */
export function DocTab({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
