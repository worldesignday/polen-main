"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/nav";

/** El sidebar no existe en mobile — este menú lo reemplaza bajo md. */
export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const sections = new Map<string, NavItem[]>();
  for (const item of items) {
    sections.set(item.section, [...(sections.get(item.section) ?? []), item]);
  }

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex size-8 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-surface hover:text-fg"
      >
        {open ? (
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
            <path d="m4 4 8 8M12 4l-8 8" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
            <path d="M2.5 5h11M2.5 8h11M2.5 11h11" />
          </svg>
        )}
      </button>

      {open && (
        <nav
          aria-label="Documentación"
          className="fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto border-t border-border bg-bg px-6 py-6"
        >
          {[...sections.entries()].map(([section, sectionItems]) => (
            <div key={section} className="mb-6">
              <span className="mb-2 block text-xs font-medium uppercase tracking-wide text-fg-subtle">
                {section}
              </span>
              <ul className="space-y-1">
                {sectionItems.map((item) => (
                  <li key={item.url}>
                    <Link
                      href={item.url}
                      aria-current={pathname === item.url ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`block rounded-md px-2 py-2 text-md transition-colors ${
                        pathname === item.url
                          ? "bg-primary-subtle font-medium text-primary-active"
                          : "text-fg-muted hover:bg-surface hover:text-fg"
                      }`}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      )}
    </div>
  );
}
