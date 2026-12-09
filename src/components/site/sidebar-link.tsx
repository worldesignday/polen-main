"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function SidebarLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`block rounded-md px-2 py-1.5 text-sm transition-colors ${
        active
          ? "bg-primary-subtle font-medium text-primary-active"
          : "text-fg-muted hover:bg-surface hover:text-fg"
      }`}
    >
      {children}
    </Link>
  );
}
