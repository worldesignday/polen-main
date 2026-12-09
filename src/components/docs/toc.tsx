"use client";

import { useEffect, useState } from "react";
import type { TOCItemType } from "fumadocs-core/toc";

/**
 * Tabla de contenidos con scroll-spy: resalta la sección cuyo heading es el
 * último que pasó el borde superior. Al hacer clic en el link de una pestaña
 * oculta, DocTabs la activa y el heading pasa a contar.
 */
export function Toc({ items }: { items: TOCItemType[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const ids = items.map((i) => i.url.slice(1));
    let raf = 0;
    // Activa = el último heading que ya pasó el borde superior (header + margen).
    // Los headings de pestañas ocultas tienen offsetParent null y se saltean.
    const update = () => {
      raf = 0;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el || !el.offsetParent) continue;
        if (el.getBoundingClientRect().top <= 168) current = id; // 160 = header 56 + scroll-padding + scroll-mt
        else break;
      }
      setActive(current ?? ids.find((id) => document.getElementById(id)?.offsetParent) ?? null);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Las pestañas montan y desmontan headings al cambiar
    const mo = new MutationObserver(onScroll);
    mo.observe(document.body, { attributes: true, attributeFilter: ["hidden"], subtree: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mo.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items]);

  if (items.length === 0) return null;
  return (
    <nav aria-label="En esta página" className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-56 shrink-0 overflow-y-auto py-10 pl-6 xl:block">
      <span className="text-xs font-medium uppercase tracking-wide text-fg-subtle">En esta página</span>
      <ul className="mt-3 space-y-2 border-l border-border text-sm">
        {items.map((item) => {
          const isActive = item.url.slice(1) === active;
          return (
            <li key={item.url}>
              <a
                href={item.url}
                aria-current={isActive ? "true" : undefined}
                style={{ paddingLeft: `${(item.depth - 1) * 12}px` }}
                className={`-ml-px block border-l py-0.5 pl-3 transition-colors hover:border-primary hover:text-fg ${
                  isActive ? "border-primary font-medium text-fg" : "border-transparent text-fg-muted"
                }`}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
