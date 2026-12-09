import { useId, type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
import { ArrowUpRight } from "./icons";

/**
 * Footer — componente NUEVO. Pie de sitio: marca con descripción y redes,
 * columnas de links, y una fila final con el legal.
 *   subtle (default): bg/subtle · default: bg/default · borde superior border/default
 *   padding vertical 48 (lg 64) · grilla 2 / 4 / 6 columnas, la marca ocupa 2
 *   título de columna Text sm/Medium text/default · links Text sm text/muted → text/default
 *   fila final Text xs text/subtle sobre línea border/default
 * Cada columna es un <nav> con nombre: el lector lista "Producto", "Ayuda"…
 */
export interface FooterProps extends HTMLAttributes<HTMLElement> {
  variant?: "subtle" | "default";
  /** Contenido centrado a 1280 o a todo el ancho */
  width?: "contained" | "full";
  /** Solo la fila final: menos padding y FooterBottom sin línea superior. Para apps internas y páginas de flujo */
  compact?: boolean;
}

const focus = "focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none";

export function Footer({ variant = "subtle", width = "contained", compact, className = "", children, ...props }: FooterProps) {
  return (
    <footer {...props} data-compact={compact || undefined} className={`group/footer border-t border-border text-sm text-fg ${variant === "subtle" ? "bg-bg-subtle" : "bg-bg"} ${className}`.trim()}>
      <div className={`px-4 sm:px-6 ${compact ? "py-6" : "py-12 lg:py-16"} ${width === "contained" ? "mx-auto max-w-7xl" : ""}`}>{children}</div>
    </footer>
  );
}

/** La grilla: FooterBrand (2 columnas) + FooterColumn (1 cada una) */
export function FooterColumns({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 lg:grid-cols-6 ${className}`.trim()}>{children}</div>;
}

export function FooterBrand({ href = "/", logo, name, description, children }: { href?: string; logo?: ReactNode; name: ReactNode; description?: ReactNode; children?: ReactNode }) {
  return (
    <div className="col-span-2 flex flex-col items-start gap-4 lg:pr-8">
      <a href={href} className={`flex items-center gap-2 rounded-xs text-md font-semibold text-fg [&_svg]:size-6 ${focus}`}>
        {logo}
        {name}
      </a>
      {description && <p className="max-w-xs text-sm text-fg-muted">{description}</p>}
      {children}
    </div>
  );
}

/** Columna de links con título; es un <nav> nombrado por el título */
export function FooterColumn({ title, children }: { title: ReactNode; children: ReactNode }) {
  const id = useId();
  return (
    <nav aria-labelledby={id} className="flex flex-col gap-3">
      <p id={id} className="text-sm font-medium text-fg">
        {title}
      </p>
      <ul className="flex flex-col gap-2 text-sm">{children}</ul>
    </nav>
  );
}

export interface FooterLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Abre en pestaña nueva, con icono y aviso para el lector */
  external?: boolean;
  children: ReactNode;
}

export function FooterLink({ external, className = "", children, ...props }: FooterLinkProps) {
  return (
    <li>
      <a
        {...props}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className={`inline-flex items-center gap-1 rounded-xs text-fg-muted transition-colors hover:text-fg ${focus} ${className}`.trim()}
      >
        {children}
        {external && (
          <>
            <ArrowUpRight className="size-[0.9em]" />
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </>
        )}
      </a>
    </li>
  );
}

/** Fila de iconos de redes: cada uno es un link con nombre */
export function FooterSocial({ label = "Redes", children }: { label?: string; children: ReactNode }) {
  return (
    <ul aria-label={label} className="flex gap-1">
      {children}
    </ul>
  );
}

export function FooterSocialLink({ label, className = "", children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { label: string; children: ReactNode }) {
  return (
    <li>
      <a
        target="_blank"
        rel="noreferrer"
        {...props}
        aria-label={label}
        className={`flex size-9 items-center justify-center rounded-md text-icon-muted transition-colors hover:bg-surface hover:text-icon ${focus} [&_svg]:size-5 ${className}`.trim()}
      >
        {children}
      </a>
    </li>
  );
}

/** Fila final: © a la izquierda, links legales a la derecha */
export function FooterBottom({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`mt-12 flex flex-col gap-4 border-t border-border pt-6 text-xs text-fg-subtle group-data-[compact]/footer:mt-0 group-data-[compact]/footer:border-t-0 group-data-[compact]/footer:pt-0 sm:flex-row sm:items-center sm:justify-between lg:mt-16 ${className}`.trim()}>
      {children}
    </div>
  );
}

/** Links legales de la fila final (FooterLink adentro) */
export function FooterLegal({ label = "Legal", children }: { label?: string; children: ReactNode }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-x-4 gap-y-2">{children}</ul>
    </nav>
  );
}
