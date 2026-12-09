"use client";

import { useRef, useState, type ComponentProps } from "react";

/**
 * <pre> de los fences de MDX. fumadocs (rehype-code) le pasa su propio
 * className, style con las vars de Shiki e `icon`; hay que fusionar el
 * className en vez de dejar que pise el nuestro, y no filtrar `icon` al DOM.
 */
export function MdxPre({
  className = "",
  children,
  ...props
}: ComponentProps<"pre"> & { icon?: string }) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  delete props.icon;

  return (
    <div className="group relative mt-4">
      <pre
        ref={ref}
        className={`${className} overflow-x-auto rounded-lg border border-border bg-bg-subtle p-4 text-sm leading-6 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[1em]`}
        {...props}
      >
        {children}
      </pre>
      <button
        type="button"
        aria-label="Copiar código"
        onClick={() => {
          navigator.clipboard.writeText(ref.current?.textContent ?? "");
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
        className="absolute right-2.5 top-2.5 rounded-md border border-border bg-bg px-2 py-1 text-xs font-medium text-fg-muted opacity-0 transition-opacity hover:text-fg focus-visible:opacity-100 group-hover:opacity-100"
      >
        {copied ? "✓ Copiado" : "Copiar"}
      </button>
    </div>
  );
}
