import Link from "next/link";
import { getNavItems } from "@/lib/nav";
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
          <nav aria-label="Principal" className="hidden items-center gap-6 text-sm text-fg-muted md:flex">
            <Link href="/docs" className="transition-colors hover:text-fg">
              Documentación
            </Link>
            <Link
              href="/docs/foundations/color"
              className="transition-colors hover:text-fg"
            >
              Fundamentos
            </Link>
            <Link
              href="/docs/components/button"
              className="transition-colors hover:text-fg"
            >
              Componentes
            </Link>
            <Link href="/docs/templates" className="transition-colors hover:text-fg">
              Templates
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <CommandPalette items={items} />
          <span className="hidden rounded-md bg-primary-subtle px-2 py-0.5 text-xs font-medium text-primary-active lg:inline">
            v0.2 · beta
          </span>
          <ThemeToggle />
          <MobileNav items={items} />
        </div>
      </div>
    </header>
  );
}
