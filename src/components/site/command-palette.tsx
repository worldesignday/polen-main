"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Command } from "cmdk";
import type { NavItem } from "@/lib/nav";

/** Sin acentos ni mayúsculas — "anatomia" encuentra "Anatomía" */
const normalize = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Todas las palabras de la búsqueda tienen que estar; el fuzzy de cmdk metía ruido */
const matchAll = (value: string, search: string) => {
  const haystack = normalize(value);
  return normalize(search).split(/\s+/).filter(Boolean).every((word) => haystack.includes(word)) ? 1 : 0;
};

/** Evento global para abrir el ⌘K desde otros componentes */
export const OPEN_SEARCH_EVENT = "polen:open-search";

export function openSearch(query?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_SEARCH_EVENT, { detail: { query } }));
}

export function CommandPalette({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const presetPending = useRef(false);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    // Cualquier parte del sitio puede abrir el buscador (p. ej. la caja de la home), con o sin texto
    const onOpenSearch = (e: Event) => {
      const preset = (e as CustomEvent<{ query?: string }>).detail?.query;
      if (preset !== undefined) {
        setQuery(preset);
        presetPending.current = preset.length > 0;
      }
      setOpen(true);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH_EVENT, onOpenSearch);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SEARCH_EVENT, onOpenSearch);
    };
  }, []);

  const groups = useMemo(() => {
    const bySection = new Map<string, NavItem[]>();
    for (const item of items) {
      const list = bySection.get(item.section) ?? [];
      list.push(item);
      bySection.set(item.section, list);
    }
    return [...bySection.entries()];
  }, [items]);

  const go = (url: string) => {
    setOpen(false);
    setQuery("");
    router.push(url);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-md border border-border bg-bg-subtle px-2.5 py-1.5 text-sm text-fg-subtle transition-colors hover:border-border-strong hover:text-fg-muted"
        aria-label="Buscar en la documentación"
      >
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
          <circle cx="7" cy="7" r="4.25" />
          <path d="m13 13-3-3" />
        </svg>
        <span className="hidden sm:inline">Buscar…</span>
        <kbd className="hidden rounded-sm border border-border bg-bg px-1.5 py-0.5 font-mono text-[10px] text-fg-subtle sm:inline">
          ⌘K
        </kbd>
      </button>

      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Buscar en la documentación"
        filter={matchAll}
        className="fixed inset-0 z-50"
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-[rgba(0,0,0,0.4)] backdrop-blur-sm"
          onClick={() => setOpen(false)}
          aria-hidden
        />
        <div className="fixed left-1/2 top-24 w-[min(90vw,34rem)] -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-bg shadow-2xl">
          <Command.Input
            value={query}
            onValueChange={setQuery}
            // Al abrirse, el diálogo selecciona el texto del campo. Si viene
            // precargado (buscador de las landings), la siguiente tecla lo
            // borraría: se deja el cursor al final, solo esa primera vez.
            onSelect={(e) => {
              if (!presetPending.current) return;
              presetPending.current = false;
              const el = e.currentTarget;
              el.setSelectionRange(el.value.length, el.value.length);
            }}
            placeholder="Buscar páginas, secciones, tokens…"
            className="w-full border-b border-border bg-transparent px-4 py-3.5 text-md text-fg outline-none placeholder:text-fg-subtle"
          />
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="px-3 py-8 text-center text-sm text-fg-muted">
              Sin resultados.
            </Command.Empty>

            {groups.map(([section, sectionItems]) => (
              <Command.Group
                key={section}
                heading={section}
                className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-fg-subtle"
              >
                {sectionItems.map((item) => (
                  <Command.Item
                    key={item.url}
                    value={`${item.title} ${item.description ?? ""}`}
                    onSelect={() => go(item.url)}
                    className="flex cursor-pointer flex-col gap-0.5 rounded-md px-3 py-2 data-[selected=true]:bg-primary-subtle"
                  >
                    <span className="text-sm font-medium text-fg">{item.title}</span>
                    {item.description && (
                      <span className="truncate text-xs text-fg-muted">
                        {item.description}
                      </span>
                    )}
                  </Command.Item>
                ))}
              </Command.Group>
            ))}

            {/* Secciones dentro de las páginas — solo al buscar, para no inundar la lista */}
            {query.trim().length >= 2 && (
              <Command.Group
                heading="Secciones"
                className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-fg-subtle"
              >
                {items.flatMap((item) =>
                  item.headings.map((h) => (
                    <Command.Item
                      key={h.url}
                      value={`${h.title} ${item.title} ${h.url}`}
                      onSelect={() => go(h.url)}
                      className="flex cursor-pointer items-baseline gap-2 rounded-md px-3 py-2 data-[selected=true]:bg-primary-subtle"
                    >
                      <span className="text-sm text-fg">{h.title}</span>
                      <span className="truncate text-xs text-fg-subtle">{item.title}</span>
                    </Command.Item>
                  )),
                )}
              </Command.Group>
            )}

            <Command.Group
              heading="Acciones"
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-fg-subtle"
            >
              <Command.Item
                value="cambiar tema dark light"
                onSelect={() => {
                  setTheme(resolvedTheme === "dark" ? "light" : "dark");
                  setOpen(false);
                }}
                className="cursor-pointer rounded-md px-3 py-2 text-sm text-fg data-[selected=true]:bg-primary-subtle"
              >
                Cambiar tema
              </Command.Item>
              <Command.Item
                value="ir al inicio home landing"
                onSelect={() => go("/")}
                className="cursor-pointer rounded-md px-3 py-2 text-sm text-fg data-[selected=true]:bg-primary-subtle"
              >
                Ir al inicio
              </Command.Item>
            </Command.Group>
          </Command.List>
        </div>
      </Command.Dialog>
    </>
  );
}
