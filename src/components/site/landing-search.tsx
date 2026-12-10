"use client";

import { useState } from "react";
import { openSearch } from "@/components/site/command-palette";

/**
 * Buscador de las landings: un campo real que, al escribir, abre la paleta
 * de búsqueda (⌘K) con lo escrito. Así hay un solo motor de búsqueda.
 */
export function LandingSearch({ placeholder }: { placeholder: string }) {
  const [value, setValue] = useState("");

  // Se envía el texto acumulado: las teclas que llegan antes de que la paleta
  // tome el foco no se pierden. El campo se vacía cuando pierde el foco.
  const send = (q: string) => {
    setValue(q);
    openSearch(q);
  };

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        send(value);
      }}
      className="flex w-full max-w-xl items-center gap-3 rounded-full border border-border bg-bg-elevated py-1.5 pl-5 pr-1.5 shadow-xs transition-[border-color,box-shadow] focus-within:border-border-hover focus-within:shadow-[0_0_0_2px_var(--focus-ring)] hover:border-border-hover"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden className="size-5 shrink-0 text-fg-subtle">
        <path d="M21 21L16.65 16.65M19 11C19 15.42 15.42 19 11 19C6.58 19 3 15.42 3 11C3 6.58 6.58 3 11 3C15.42 3 19 6.58 19 11Z" />
      </svg>
      <label className="sr-only" htmlFor="landing-search">
        Buscar en Polen
      </label>
      <input
        id="landing-search"
        type="search"
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(e) => send(e.target.value)}
        onBlur={() => setValue("")}
        className="h-9 min-w-0 flex-1 bg-transparent text-md text-fg placeholder:text-fg-subtle focus:outline-none"
      />
      <kbd className="hidden rounded-sm border border-border px-1.5 py-0.5 font-mono text-xs text-fg-muted sm:block">⌘K</kbd>
    </form>
  );
}
