"use client";

import { createContext, useContext, type AnchorHTMLAttributes, type ComponentProps, type HTMLAttributes, type ReactNode } from "react";
import { NavigationMenu as Base } from "@base-ui/react/navigation-menu";
import { Drawer, DrawerBody, DrawerHeader } from "./drawer";
import { ChevronDown, Menu as MenuIcon } from "./icons";

/**
 * Navbar — componente NUEVO. Barra superior de un sitio o una app: marca a la
 * izquierda, navegación al lado, acciones a la derecha. Cuando la barra es
 * angosta la navegación se esconde y aparece ☰, que abre un Drawer lateral.
 *   alto 56 (md) · 64 (lg) · borde inferior border/default
 *   solid: bg/elevated · translucent: bg/elevated al 80 % + blur
 *   link 36 de alto · Text sm/Medium · text/muted → text/default en hover y activo
 *   activo: marcador 2 px primary/solid pegado al borde inferior de la barra
 *   desplegable: popover bg/elevated + border/default + Elevation/lg · radius-lg
 * Se pliega según el ancho de la BARRA (container query), no del viewport:
 * así funciona igual dentro de un layout con sidebar o en la doc.
 * Desplegables, hover con demora, flechas y Esc: Base UI Navigation Menu.
 */
export type NavbarCollapse = "sm" | "md" | "lg" | "never";

export interface NavbarProps extends HTMLAttributes<HTMLElement> {
  size?: "md" | "lg";
  variant?: "solid" | "translucent";
  position?: "sticky" | "static";
  /** Contenido centrado a 1280 o a todo el ancho */
  width?: "contained" | "full";
  /** Debajo de este ancho de barra (640 / 768 / 1024) la navegación se pliega a ☰. never: nunca se pliega (pocos links) */
  collapse?: NavbarCollapse;
}

const NavbarContext = createContext<{ collapse: NavbarCollapse }>({ collapse: "md" });

const hideBelow: Record<NavbarCollapse, string> = { sm: "@max-[640px]:hidden", md: "@max-[768px]:hidden", lg: "@max-[1024px]:hidden", never: "" };
const showBelow: Record<NavbarCollapse, string> = { sm: "@min-[640px]:hidden", md: "@min-[768px]:hidden", lg: "@min-[1024px]:hidden", never: "hidden" };

const focus = "focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none";
const itemClass = `relative flex h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium text-fg-muted transition-colors select-none hover:bg-bg-subtle hover:text-fg [&_svg]:size-4 ${focus}`;

export function Navbar({ size = "md", variant = "solid", position = "sticky", width = "contained", collapse = "md", className = "", children, ...props }: NavbarProps) {
  return (
    <NavbarContext.Provider value={{ collapse }}>
      <header
        {...props}
        className={`@container w-full border-b border-border text-fg ${position === "sticky" ? "sticky top-0 z-40" : ""} ${
          variant === "translucent" ? "bg-bg-elevated/80 backdrop-blur-md" : "bg-bg-elevated"
        } ${size === "lg" ? "[--navbar-h:64px]" : "[--navbar-h:56px]"} ${className}`.trim()}
      >
        <div className={`flex h-(--navbar-h) items-center gap-6 px-4 @3xl:px-6 ${width === "contained" ? "mx-auto max-w-7xl" : ""}`}>{children}</div>
      </header>
    </NavbarContext.Provider>
  );
}

/** Logo + nombre, siempre a la izquierda; lleva al inicio */
export function NavbarBrand({ href = "/", className = "", children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={href} {...props} className={`flex shrink-0 items-center gap-2 rounded-xs text-md font-semibold text-fg [&_svg]:size-6 ${focus} ${className}`.trim()}>
      {children}
    </a>
  );
}

/** La navegación de escritorio: NavbarLink y NavbarMenu adentro */
export function NavbarNav({ label = "Principal", className = "", children }: { label?: string; className?: string; children: ReactNode }) {
  const { collapse } = useContext(NavbarContext);
  return (
    <Base.Root aria-label={label} className={`${hideBelow[collapse]} ${className}`.trim()}>
      <Base.List className="flex items-center gap-1">{children}</Base.List>
      <Base.Portal>
        <Base.Positioner
          sideOffset={8}
          collisionPadding={{ top: 5, bottom: 5, left: 20, right: 20 }}
          collisionAvoidance={{ side: "none" }}
          className="z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-(--ds-duration-base) ease-move before:absolute before:inset-x-0 before:-top-2 before:h-2 before:content-[''] data-instant:transition-none"
        >
          <Base.Popup className="relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-lg border border-border bg-bg-elevated shadow-lg outline-none transition-[opacity,transform,width,height,scale] duration-(--ds-duration-base) ease-enter data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-(--ds-duration-fast) data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
            <Base.Viewport className="relative h-full w-full overflow-hidden" />
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}

export interface NavbarLinkProps extends Omit<ComponentProps<typeof Base.Link>, "className" | "children"> {
  /** Página actual: text/default + marcador y aria-current */
  active?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function NavbarLink({ active, icon, className = "", children, ...props }: NavbarLinkProps) {
  return (
    <Base.Item>
      <Base.Link
        {...props}
        active={active}
        aria-current={active ? "page" : undefined}
        className={`${itemClass} after:absolute after:inset-x-3 after:bottom-[calc((36px_-_var(--navbar-h))_/_2)] after:h-0.5 after:rounded-full after:bg-primary after:opacity-0 after:transition-opacity data-active:text-fg data-active:after:opacity-100 ${className}`.trim()}
      >
        {icon}
        {children}
      </Base.Link>
    </Base.Item>
  );
}

/** Un ítem que despliega un panel de NavbarMenuLink (hover o clic) */
export function NavbarMenu({ label, icon, columns = 1, children }: { label: ReactNode; icon?: ReactNode; columns?: 1 | 2; children: ReactNode }) {
  return (
    <Base.Item>
      <Base.Trigger className={`${itemClass} data-popup-open:bg-bg-subtle data-popup-open:text-fg`}>
        {icon}
        {label}
        <Base.Icon className="text-icon-subtle transition-transform duration-(--ds-duration-fast) ease-move data-popup-open:rotate-180">
          <ChevronDown />
        </Base.Icon>
      </Base.Trigger>
      <Base.Content className="h-full w-[calc(100vw-40px)] p-2 transition-[opacity,translate] duration-(--ds-duration-base) ease-move data-ending-style:opacity-0 data-starting-style:opacity-0 sm:w-max sm:max-w-120 data-starting-style:data-[activation-direction=left]:-translate-x-1/2 data-starting-style:data-[activation-direction=right]:translate-x-1/2 data-ending-style:data-[activation-direction=left]:translate-x-1/2 data-ending-style:data-[activation-direction=right]:-translate-x-1/2 motion-reduce:transition-none">
        <ul className={columns === 2 ? "grid grid-cols-1 gap-1 sm:grid-cols-2" : "flex min-w-64 flex-col gap-1"}>{children}</ul>
      </Base.Content>
    </Base.Item>
  );
}

export interface NavbarMenuLinkProps extends Omit<ComponentProps<typeof Base.Link>, "className" | "children"> {
  label: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
}

export function NavbarMenuLink({ label, description, icon, ...props }: NavbarMenuLinkProps) {
  return (
    <li>
      <Base.Link
        closeOnClick
        {...props}
        className="flex gap-3 rounded-md p-2.5 text-left transition-colors hover:bg-bg-subtle focus-visible:bg-bg-subtle focus-visible:outline-none data-active:bg-primary-faint"
      >
        {icon && <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-primary-faint text-primary-accent [&_svg]:size-4">{icon}</span>}
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="text-sm font-medium text-fg">{label}</span>
          {description && <span className="text-xs text-fg-muted">{description}</span>}
        </span>
      </Base.Link>
    </li>
  );
}

/** Lo que va a la derecha: búsqueda, botones, avatar, ☰ */
export function NavbarActions({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`ml-auto flex shrink-0 items-center gap-2 ${className}`.trim()}>{children}</div>;
}

/** El botón ☰ y su Drawer: aparece cuando la navegación se pliega */
export function NavbarMobile({ label = "Menú", className = "", children }: { label?: string; className?: string; children: ReactNode }) {
  const { collapse } = useContext(NavbarContext);
  return (
    <div className={`${showBelow[collapse]} ${className}`.trim()}>
      <Drawer
        side="left"
        size="sm"
        trigger={
          <button type="button" aria-label={`Abrir ${label.toLowerCase()}`} className={`flex size-9 items-center justify-center rounded-md text-icon-muted transition-colors hover:bg-bg-subtle hover:text-icon ${focus} [&_svg]:size-5`}>
            <MenuIcon />
          </button>
        }
      >
        <DrawerHeader title={label} />
        <DrawerBody className="px-3 pb-4">
          <nav aria-label={label}>
            <ul className="flex flex-col gap-0.5">{children}</ul>
          </nav>
        </DrawerBody>
      </Drawer>
    </div>
  );
}

export interface NavbarMobileLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

export function NavbarMobileLink({ active, icon, className = "", children, ...props }: NavbarMobileLinkProps) {
  return (
    <li>
      <a
        {...props}
        aria-current={active ? "page" : undefined}
        className={`flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors [&_svg]:size-5 ${focus} ${
          active ? "bg-primary-faint text-primary-text [&_svg]:text-primary-accent" : "text-fg hover:bg-bg-subtle [&_svg]:text-icon-muted"
        } ${className}`.trim()}
      >
        {icon}
        {children}
      </a>
    </li>
  );
}

/** Un bloque con título dentro del Drawer (lo que en escritorio era un NavbarMenu) */
export function NavbarMobileGroup({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <li className="mt-3 first:mt-0">
      <p className="mb-1 px-3 text-xs font-medium tracking-sm text-fg-subtle uppercase">{label}</p>
      <ul className="flex flex-col gap-0.5">{children}</ul>
    </li>
  );
}
