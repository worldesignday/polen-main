import type { CSSProperties } from "react";
import { DuoIcon } from "@/components/site/duo-icon";
import { LandingSearch } from "@/components/site/landing-search";

export interface LandingJump {
  id: string;
  name: string;
  icon: string;
  style?: CSSProperties;
  /** Por defecto salta a #id en la misma página */
  href?: string;
}

/** Encabezado común de las landings de capa: título, buscador y accesos rápidos con color */
export function LandingHeader({
  eyebrow,
  title,
  lead,
  searchPlaceholder,
  jumps,
  jumpsLabel,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  searchPlaceholder: string;
  jumps: LandingJump[];
  jumpsLabel: string;
}) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-12 pt-16 sm:pt-24">
      <p className="text-xs font-medium uppercase tracking-sm text-primary-accent">{eyebrow}</p>
      <h1 className="mt-3 text-heading-md font-medium tracking-tight text-fg">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-fg-muted">{lead}</p>
      <div className="mt-8">
        <LandingSearch placeholder={searchPlaceholder} />
      </div>
      <nav aria-label={jumpsLabel} className="mt-6 flex flex-wrap gap-3">
        {jumps.map((j) => (
          <a
            key={j.id}
            href={j.href ?? `#${j.id}`}
            style={j.style}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-primary-border bg-primary-subtle pl-1.5 pr-4 text-sm font-medium text-primary-text transition-colors hover:bg-primary-subtle-hover focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-fg [&_svg]:size-4">
              <DuoIcon name={j.icon} />
            </span>
            {j.name}
          </a>
        ))}
      </nav>
    </section>
  );
}
