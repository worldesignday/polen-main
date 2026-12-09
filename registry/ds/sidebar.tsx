"use client";

import { createContext, useContext, useId, useState, type HTMLAttributes, type ReactElement, type ReactNode } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import { Tooltip } from "./tooltip";
import { ChevronDown, ChevronLeft } from "./icons";

/**
 * Sidebar — componente NUEVO. Navegación lateral de una app: marca arriba,
 * grupos de ítems con icono, usuario abajo. Se puede plegar a un riel de
 * iconos de 64 px; plegado, cada ítem muestra su nombre en un Tooltip.
 *   ancho 256 · plegado 64 · borde derecho border/default
 *   default: bg/default · subtle: bg/subtle
 *   ítem 36 de alto · radius-md · Text sm/Medium · icono 20 icon/muted
 *   hover: bg/subtle + text/default · activo: primary/faint + primary/text + icono primary/accent
 *   grupo: label Text xs/Medium mayúsculas text/subtle · sub-ítems con línea border/default
 * En mobile no se pliega: va adentro de un Drawer (ver Navbar → NavbarMobile).
 * Los grupos anidados abren y cierran con Base UI Collapsible.
 */
export interface SidebarProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** Plegado controlado */
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Muestra abajo el botón para plegar / desplegar */
  collapsible?: boolean;
  variant?: "default" | "subtle";
  children: ReactNode;
}

const SidebarContext = createContext<{ collapsed: boolean; setCollapsed: (collapsed: boolean) => void }>({ collapsed: false, setCollapsed: () => {} });

/** `collapsed` del Sidebar más cercano — para adaptar lo que pongas en header o footer */
export const useSidebar = () => useContext(SidebarContext);

const focus = "focus-visible:shadow-[inset_0_0_0_2px_var(--focus-ring)] focus-visible:outline-none";

export function Sidebar({ collapsed: collapsedProp, defaultCollapsed = false, onCollapsedChange, collapsible, variant = "default", className = "", children, ...props }: SidebarProps) {
  const [internal, setInternal] = useState(defaultCollapsed);
  const collapsed = collapsedProp ?? internal;
  const setCollapsed = (next: boolean) => {
    setInternal(next);
    onCollapsedChange?.(next);
  };
  return (
    <SidebarContext.Provider value={{ collapsed, setCollapsed }}>
      <aside
        {...props}
        data-collapsed={collapsed || undefined}
        className={`flex self-stretch shrink-0 flex-col border-r border-border text-fg transition-[width] duration-(--ds-duration-fast) ease-move motion-reduce:transition-none ${collapsed ? "w-16" : "w-64"} ${
          variant === "subtle" ? "bg-bg-subtle" : "bg-bg"
        } ${className}`.trim()}
      >
        {children}
        {collapsible && (
          <div className="shrink-0 border-t border-border p-2">
            <SidebarToggle />
          </div>
        )}
      </aside>
    </SidebarContext.Provider>
  );
}

/** Marca arriba: logo siempre, nombre solo desplegado */
export function SidebarHeader({ logo, href, className = "", children }: { logo?: ReactNode; href?: string; className?: string; children?: ReactNode }) {
  const { collapsed } = useContext(SidebarContext);
  const inner = (
    <>
      {logo && <span className="flex size-8 shrink-0 items-center justify-center [&_svg]:size-6">{logo}</span>}
      {collapsed ? <span className="sr-only">{children}</span> : <span className="truncate text-md font-semibold text-fg">{children}</span>}
    </>
  );
  const cls = `flex min-w-0 items-center gap-2 rounded-md ${focus}`;
  return (
    <div className={`flex h-14 shrink-0 items-center border-b border-border ${collapsed ? "justify-center px-2" : "px-3"} ${className}`.trim()}>
      {href ? (
        <a href={href} className={cls}>
          {inner}
        </a>
      ) : (
        <div className={cls}>{inner}</div>
      )}
    </div>
  );
}

/** La lista de navegación; adentro van SidebarItem y SidebarGroup */
export function SidebarNav({ label = "Principal", className = "", children }: { label?: string; className?: string; children: ReactNode }) {
  return (
    <nav aria-label={label} className={`min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-2 ${className}`.trim()}>
      <ul className="flex flex-col gap-0.5">{children}</ul>
    </nav>
  );
}

/** Sección con título; plegado, el título se vuelve una línea */
export function SidebarGroup({ label, children }: { label?: ReactNode; children: ReactNode }) {
  const { collapsed } = useContext(SidebarContext);
  const id = useId();
  return (
    <li className="mt-4 first:mt-0">
      {label &&
        (collapsed ? (
          <>
            <span aria-hidden className="mx-auto mb-2 block h-px w-6 bg-border" />
            <span id={id} className="sr-only">
              {label}
            </span>
          </>
        ) : (
          <p id={id} className="mb-1 px-3 text-xs font-medium tracking-sm text-fg-subtle uppercase">
            {label}
          </p>
        ))}
      <ul aria-labelledby={label ? id : undefined} className="flex flex-col gap-0.5">
        {children}
      </ul>
    </li>
  );
}

export interface SidebarSubItem {
  label: ReactNode;
  href?: string;
  active?: boolean;
  onClick?: () => void;
}

export interface SidebarItemProps {
  href?: string;
  icon?: ReactNode;
  /** Página actual */
  active?: boolean;
  /** Contador o Badge al final; plegado se vuelve un punto */
  badge?: ReactNode;
  onClick?: () => void;
  /** Sub-ítems: el ítem pasa a abrir y cerrar un grupo */
  items?: SidebarSubItem[];
  /** Grupo abierto al inicio (por defecto, si un sub-ítem está activo) */
  defaultOpen?: boolean;
  children: ReactNode;
}

export function SidebarItem({ href, icon, active, badge, onClick, items, defaultOpen, children }: SidebarItemProps) {
  const { collapsed, setCollapsed } = useContext(SidebarContext);
  const childActive = Boolean(items?.some((item) => item.active));
  const [open, setOpen] = useState(defaultOpen ?? childActive);
  const highlighted = active || (collapsed && childActive);

  const base = `group/item relative flex items-center gap-3 rounded-md text-sm font-medium transition-colors select-none ${focus} ${collapsed ? "mx-auto size-10 justify-center" : "h-9 w-full px-3"}`;
  const tone = highlighted ? "bg-primary-faint text-primary-text" : childActive ? "text-fg hover:bg-bg-subtle" : "text-fg-muted hover:bg-bg-subtle hover:text-fg";
  const cls = `${base} ${tone}`;
  const content = (
    <>
      {icon && <span className={`shrink-0 [&_svg]:size-5 ${highlighted ? "text-primary-accent" : "text-icon-muted group-hover/item:text-icon"}`}>{icon}</span>}
      {collapsed ? <span className="sr-only">{children}</span> : <span className="min-w-0 flex-1 truncate text-left">{children}</span>}
      {badge !== undefined &&
        (collapsed ? (
          <>
            <span aria-hidden className="absolute top-1.5 right-1.5 size-2 rounded-full bg-primary" />
            <span className="sr-only">{badge}</span>
          </>
        ) : (
          <span className="shrink-0 text-xs text-fg-subtle">{badge}</span>
        ))}
    </>
  );
  const wrap = (el: ReactElement<Record<string, unknown>>) =>
    collapsed ? (
      <Tooltip content={children} side="right">
        {el}
      </Tooltip>
    ) : (
      el
    );

  if (items) {
    if (collapsed) {
      // Plegado no hay dónde abrir el grupo: el clic despliega el sidebar con el grupo abierto
      return (
        <li>
          {wrap(
            <button
              type="button"
              className={cls}
              onClick={() => {
                setCollapsed(false);
                setOpen(true);
              }}
            >
              {content}
            </button>,
          )}
        </li>
      );
    }
    return (
      <li>
        <Collapsible.Root open={open} onOpenChange={setOpen}>
          <Collapsible.Trigger className={cls}>
            {content}
            <ChevronDown className="size-4 shrink-0 text-icon-subtle transition-transform duration-(--ds-duration-fast) ease-move group-data-panel-open/item:rotate-180" />
          </Collapsible.Trigger>
          <Collapsible.Panel className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-(--ds-duration-fast) ease-move data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
            <ul className="my-1 ml-[22px] flex flex-col gap-0.5 border-l border-border pl-2.5">
              {items.map((item, i) => {
                const subCls = `flex h-8 w-full items-center rounded-md px-3 text-left text-sm transition-colors ${focus} ${
                  item.active ? "bg-primary-faint font-medium text-primary-text" : "text-fg-muted hover:bg-bg-subtle hover:text-fg"
                }`;
                return (
                  <li key={i}>
                    {item.href ? (
                      <a href={item.href} onClick={item.onClick} aria-current={item.active ? "page" : undefined} className={subCls}>
                        {item.label}
                      </a>
                    ) : (
                      <button type="button" onClick={item.onClick} aria-current={item.active ? "page" : undefined} className={subCls}>
                        {item.label}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </Collapsible.Panel>
        </Collapsible.Root>
      </li>
    );
  }

  const el = href ? (
    <a href={href} onClick={onClick} aria-current={active ? "page" : undefined} className={cls}>
      {content}
    </a>
  ) : (
    <button type="button" onClick={onClick} aria-current={active ? "page" : undefined} className={cls}>
      {content}
    </button>
  );
  return <li>{wrap(el)}</li>;
}

/** Lo de abajo: usuario, logout, ayuda. Usá useSidebar() para esconder texto plegado */
export function SidebarFooter({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mt-auto shrink-0 border-t border-border p-2 ${className}`.trim()}>{children}</div>;
}

/** Botón plegar / desplegar (el Sidebar lo pone solo con `collapsible`) */
export function SidebarToggle({ className = "" }: { className?: string }) {
  const { collapsed, setCollapsed } = useContext(SidebarContext);
  const label = collapsed ? "Desplegar menú" : "Plegar menú";
  const btn = (
    <button
      type="button"
      aria-label={label}
      aria-expanded={!collapsed}
      onClick={() => setCollapsed(!collapsed)}
      className={`flex items-center gap-3 rounded-md text-sm font-medium text-fg-muted transition-colors hover:bg-bg-subtle hover:text-fg ${focus} ${collapsed ? "mx-auto size-10 justify-center" : "h-9 w-full px-3"} ${className}`.trim()}
    >
      <ChevronLeft className={`size-5 shrink-0 text-icon-muted transition-transform duration-(--ds-duration-fast) ease-move ${collapsed ? "rotate-180" : ""}`} />
      {!collapsed && <span>Plegar</span>}
    </button>
  );
  return collapsed ? (
    <Tooltip content={label} side="right">
      {btn}
    </Tooltip>
  ) : (
    btn
  );
}
