"use client";

import { useMemo, useState } from "react";
import iconsData from "@/lib/icons-data.json";

type IconSet = "line" | "duocolor";

interface IconEntry {
  name: string;
  category: string;
  keywords: string[];
}

const sets: Record<IconSet, { label: string; desc: string }> = {
  line: { label: "Line", desc: "Trazo 2px, un solo color." },
  duocolor: { label: "Duocolor", desc: "Trazo + acento al 40% del mismo color." },
};

/** El SVG se pinta como máscara: hereda currentColor y respeta el alpha
 *  del acento duocolor, así el set entero es theme-aware sin tocar los
 *  archivos. */
function IconGlyph({ set, name }: { set: IconSet; name: string }) {
  const src = `/icons/${set}/${name}.svg`;
  return (
    <span
      aria-hidden
      className="size-6 shrink-0 bg-current"
      style={{
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}

function IconCell({ set, icon }: { set: IconSet; icon: IconEntry }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const svg = await fetch(`/icons/${set}/${icon.name}.svg`).then((r) => r.text());
    await navigator.clipboard.writeText(svg);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      title={`${icon.name} — click para copiar el SVG`}
      className="group/icon relative flex flex-col items-center gap-2 rounded-md border border-transparent px-1 py-3 text-fg transition-colors hover:border-border hover:bg-bg-subtle focus-visible:border-border"
    >
      <IconGlyph set={set} name={icon.name} />
      <span className="w-full truncate text-center font-mono text-[10px] leading-4 text-fg-subtle group-hover/icon:text-fg-muted">
        {icon.name}
      </span>
      {copied && (
        <span className="absolute inset-0 flex items-center justify-center rounded-md bg-primary text-xs font-medium text-primary-fg">
          ✓ SVG
        </span>
      )}
    </button>
  );
}

export function IconGallery() {
  const [set, setSet] = useState<IconSet>("line");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const icons = (iconsData as Record<IconSet, IconEntry[]>)[set];
  const categories = useMemo(
    () => [...new Set(icons.map((i) => i.category))],
    [icons],
  );

  const q = query.trim().toLowerCase();
  const filtered = icons.filter((icon) => {
    if (category && icon.category !== category) return false;
    if (!q) return true;
    return (
      icon.name.includes(q) || icon.keywords.some((k) => k.includes(q))
    );
  });

  // sin búsqueda se agrupa por categoría; buscando, grilla plana
  const grouped = q
    ? null
    : filtered.reduce<Record<string, IconEntry[]>>((acc, icon) => {
        (acc[icon.category] ??= []).push(icon);
        return acc;
      }, {});

  const grid = (items: IconEntry[]) => (
    <div className="grid grid-cols-3 gap-1 sm:grid-cols-4 md:grid-cols-6">
      {items.map((icon) => (
        <IconCell key={icon.name} set={set} icon={icon} />
      ))}
    </div>
  );

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1 rounded-md border border-border bg-bg p-1">
          {(Object.keys(sets) as IconSet[]).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={set === s}
              onClick={() => setSet(s)}
              className={`rounded-sm px-2.5 py-1 text-xs font-medium transition-colors ${
                set === s
                  ? "bg-primary-subtle text-primary-active"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              {sets[s].label}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Buscar entre ${icons.length} iconos…`}
          className="h-[34px] min-w-52 flex-1 rounded-md border border-border bg-bg px-3 text-sm text-fg placeholder:text-fg-subtle"
        />
        <select
          value={category ?? ""}
          onChange={(e) => setCategory(e.target.value || null)}
          aria-label="Categoría"
          className="h-[34px] rounded-md border border-border bg-bg px-2 text-sm text-fg"
        >
          <option value="">Todas las categorías</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-2 text-xs text-fg-subtle">
        {sets[set].desc} · {filtered.length} iconos · click = copiar SVG
      </p>

      {filtered.length === 0 && (
        <p className="mt-8 text-sm text-fg-muted">
          Nada para “{query}” — probá con el nombre en inglés (send, user, arrow…).
        </p>
      )}

      {grouped
        ? Object.entries(grouped).map(([cat, items]) => (
            <section
              key={cat}
              className="mt-8 [content-visibility:auto] [contain-intrinsic-size:auto_400px]"
            >
              <h3 className="mb-2 text-sm font-medium text-fg">
                {cat}
                <span className="ml-2 font-mono text-xs text-fg-subtle">
                  {items.length}
                </span>
              </h3>
              {grid(items)}
            </section>
          ))
        : (
            <div className="mt-6">{grid(filtered)}</div>
          )}
    </div>
  );
}
