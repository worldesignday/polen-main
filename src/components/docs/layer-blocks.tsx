import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { accessLabel, type AccessLevel } from "@/lib/layers";

/**
 * Bloques compartidos por las páginas de la arquitectura por capas.
 * Se registran en mdx-components.tsx.
 */

/** Contenido que la fuente (p. ej. el Manual de imagen) todavía no define. */
export function Pending({ title = "Pendiente", children }: { title?: string; children: ReactNode }) {
  return (
    <aside
      role="note"
      className="mt-4 rounded-lg border border-dashed border-warning-border bg-warning-faint p-4 text-sm leading-6 text-fg-muted [&>p]:mt-0"
    >
      <p className="mb-1 flex items-center gap-2 font-medium text-warning-text">
        <span className="rounded-sm bg-warning-subtle px-1.5 py-0.5 text-[11px] uppercase tracking-wide">Pendiente</span>
        {title !== "Pendiente" && title}
      </p>
      {children}
    </aside>
  );
}

/** Aviso de nivel de acceso. Solo visual: en esta versión el contenido sigue siendo público. */
export function AccessNote({ level = "U", children }: { level?: AccessLevel; children?: ReactNode }) {
  return (
    <p className="mt-4 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-bg-subtle px-3 py-2 text-xs text-fg-muted">
      <span className="rounded-md border border-border bg-bg px-2 py-0.5 font-medium text-fg">{accessLabel[level]}</span>
      {children ?? "En la versión final este contenido requerirá ingresar con la cuenta UEB. Por ahora es público."}
    </p>
  );
}

/** Bloque «Zona gris»: cierra las páginas técnicas y lleva a la capa de criterios. */
export function ZonaGris({ children }: { children?: ReactNode }) {
  return (
    <aside aria-labelledby="zona-gris" className="mt-12 rounded-xl bg-surface p-6">
      <p id="zona-gris" className="text-lg font-semibold text-fg">
        Zona gris · ¿Su caso no está aquí?
      </p>
      <div className="mt-2 text-sm leading-6 text-fg-muted [&>p]:mt-0">
        {children ?? "Si su pieza tiene una situación que esta página no resuelve, consulte los criterios de decisión o solicite una excepción al CDC."}
      </div>
      <Link
        href="/criterios"
        className="mt-4 inline-flex rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-fg transition-colors hover:bg-primary-hover"
      >
        Ver criterios y excepciones
      </Link>
    </aside>
  );
}

export interface DownloadItem {
  name: string;
  /** Formatos disponibles, p. ej. "PNG" o "SVG · PDF" */
  format: string;
  href?: string;
  level?: AccessLevel;
}

/** Lista de archivos descargables con su formato y nivel de acceso previsto. */
export function Downloads({ items }: { items: DownloadItem[] }) {
  return (
    <ul className="mt-4 divide-y divide-border rounded-lg border border-border">
      {items.map((item) => (
        <li key={item.name} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <span className="flex flex-col">
            <span className="text-sm font-medium text-fg">{item.name}</span>
            <span className="text-xs text-fg-subtle">{item.format}</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="rounded-md border border-border px-2 py-0.5 text-xs text-fg-muted">
              {accessLabel[item.level ?? "U"]}
            </span>
            {item.href ? (
              <a
                href={item.href}
                download
                className="rounded-md border border-border px-3 py-1.5 text-sm font-medium text-fg transition-colors hover:border-border-hover"
              >
                Descargar
              </a>
            ) : (
              <span className="rounded-md border border-dashed border-border px-3 py-1.5 text-sm text-fg-subtle">
                Próximamente
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Imagen documental con pie de foto. Las imágenes viven en /public. */
export function Figure({
  src,
  alt,
  caption,
  width = 1200,
  height = 800,
}: {
  src: string;
  alt: string;
  caption?: ReactNode;
  width?: number;
  height?: number;
}) {
  return (
    <figure className="mt-6 overflow-hidden rounded-lg border border-border">
      <div className="flex items-center justify-center bg-white p-4">
        <Image src={src} alt={alt} width={width} height={height} className="h-auto max-h-[28rem] w-auto" />
      </div>
      {caption && <figcaption className="border-t border-border px-4 py-2.5 text-sm text-fg-muted">{caption}</figcaption>}
    </figure>
  );
}

/** Rejilla de figuras (versiones del logo, aplicaciones, etc.) */
export function FigureGrid({ children }: { children: ReactNode }) {
  return <div className="mt-2 grid gap-4 sm:grid-cols-2 [&>figure]:mt-4">{children}</div>;
}
