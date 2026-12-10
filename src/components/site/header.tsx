import Link from "next/link";
import { getNavItems } from "@/lib/nav";
import { layers } from "@/lib/layers";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { CommandPalette } from "./command-palette";
import { MobileNav } from "./mobile-nav";

export function Header() {
  const items = getNavItems();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-fg transition-opacity hover:opacity-70">
            <Logo className="h-5 w-auto" />
          </Link>
          {/* Las 6 ramas de la arquitectura por capas, siempre completas */}
          <nav aria-label="Principal" className="hidden items-center gap-5 text-sm text-fg-muted lg:flex">
            {layers.map((layer) => (
              <Link key={layer.id} href={layer.href} className="transition-colors hover:text-fg">
                {layer.name}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <CommandPalette items={items} />
          <button
            type="button"
            disabled
            title="El asistente de marca llega con la capa de IA"
            className="hidden cursor-not-allowed items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs font-medium text-fg-subtle xl:inline-flex"
          >
            Asistente IA
            <span className="rounded-sm bg-surface px-1 text-[10px] uppercase tracking-wide">Próximamente</span>
          </button>
          <span className="hidden rounded-md bg-primary-subtle px-2 py-0.5 text-xs font-medium text-primary-active lg:inline">
            v0.3 · beta
          </span>
          <ThemeToggle />
          <MobileNav items={items} />
        </div>
      </div>
    </header>
  );
}
