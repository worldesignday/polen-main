import Link from "next/link";
import { Hero } from "@/components/site/hero";
import { Showcase } from "@/components/site/showcase";
import { componentStatus } from "@/registry/status";
import { ramps, semantic, textScale, headingScale } from "@/tokens";

const stats = {
  components: componentStatus.filter((c) => c.code === "done").length,
  roles: Object.keys(semantic).length,
  ramps: ramps.length,
};

const starts = [
  { title: "Para diseñadores", href: "/docs/getting-started/designers", text: "Activá las librerías de Figma, elegí el rol correcto y usá los componentes sin romperlos." },
  { title: "Para developers", href: "/docs/getting-started/developers", text: "Instalá los tokens y cada componente con un comando. React 19, Tailwind 4, Base UI." },
  { title: "Estado de componentes", href: "/docs/getting-started/status", text: "Qué existe hoy en Figma, en código y en la documentación, y qué falta." },
];

const how = [
  { title: "Una sola fuente de verdad", text: "Los tokens se exportan de Figma y generan el CSS. Las tablas de las docs leen los mismos archivos que los componentes." },
  { title: "Roles antes que valores", text: `${stats.roles} roles semánticos conectan ${stats.ramps} rampas de color con cada componente: el dark mode no cuesta trabajo.` },
  { title: "Accesible por construcción", text: "Comportamiento sobre Base UI; cada ejemplo del registry pasa por axe en los tests, y cada página documenta teclado y ARIA." },
  { title: "Código real", text: "Todo snippet que copiás es el código que renderiza el preview. El playground genera el snippet desde el mismo estado." },
];

function Section({ id, eyebrow, title, text, children }: { id: string; eyebrow: string; title: string; text?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
      <p className="text-xs font-medium uppercase tracking-sm text-primary-accent">{eyebrow}</p>
      <h2 id={`${id}-title`} className="mt-2 text-heading-xs font-medium tracking-tight text-fg">{title}</h2>
      {text && <p className="mt-3 max-w-2xl text-md text-fg-muted">{text}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero stats={stats} />

      <Section id="empezar" eyebrow="Empezar" title="Elegí tu camino">
        <ul className="grid gap-4 sm:grid-cols-3">
          {starts.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="flex h-full flex-col gap-2 rounded-2xl border border-border bg-bg-elevated p-6 transition-[border-color,box-shadow] hover:border-border-hover hover:shadow-sm focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none">
                <span className="text-lg font-semibold text-fg">{s.title}</span>
                <span className="text-sm text-fg-muted">{s.text}</span>
                <span className="mt-auto pt-3 text-sm font-medium text-primary-accent">Leer →</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="componentes" eyebrow="Componentes" title={`${stats.components} componentes, los mismos en Figma y en código`} text="Probálos: son los componentes reales del registry, con sus estados, teclado y dark mode.">
        <Showcase />
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-muted">
          <Link href="/docs/components/button" className="font-medium text-primary-accent underline-offset-4 hover:underline">Ver todos los componentes →</Link>
          <Link href="/docs/templates" className="font-medium text-primary-accent underline-offset-4 hover:underline">Ver los templates de página →</Link>
        </p>
      </Section>

      <Section id="fundamentos" eyebrow="Fundamentos" title="Color, tipografía, espaciado, elevación" text="Todo lo que los componentes tienen en común, importado tal cual de 🌻 FDS Design Tokens.">
        <div className="grid gap-4 lg:grid-cols-2">
          <Link href="/docs/foundations/color" className="rounded-2xl border border-border bg-bg-elevated p-6 transition-[border-color,box-shadow] hover:border-border-hover hover:shadow-sm focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none">
            <span className="text-lg font-semibold text-fg">Color</span>
            <p className="mt-1 text-sm text-fg-muted">{stats.ramps} rampas de 12 pasos, light y dark, y {stats.roles} roles semánticos.</p>
            <ul className="mt-5 flex flex-col gap-1.5" aria-hidden>
              {ramps.map((r) => (
                <li key={r.name} className="flex overflow-hidden rounded-sm">
                  {Object.values(r.light).map((t, i) => (
                    <span key={i} className="h-4 flex-1" style={{ backgroundColor: t.value }} />
                  ))}
                </li>
              ))}
            </ul>
          </Link>
          <div className="grid gap-4">
            <Link href="/docs/foundations/typography" className="rounded-2xl border border-border bg-bg-elevated p-6 transition-[border-color,box-shadow] hover:border-border-hover hover:shadow-sm focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none">
              <span className="text-lg font-semibold text-fg">Tipografía</span>
              <p className="mt-1 text-sm text-fg-muted">PP Neue Montreal · 3 tiers × 6 pasos.</p>
              <p className="mt-4 truncate text-heading-sm font-medium tracking-tight text-fg" aria-hidden>Aa Un sistema, una voz</p>
              <p className="mt-1 text-xs text-fg-subtle" aria-hidden>
                text {Object.values(textScale).map((t) => t.value.fontSize).join(" · ")} — heading {Object.values(headingScale).map((t) => t.value.fontSize).join(" · ")}
              </p>
            </Link>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/docs/foundations/spacing" className="rounded-2xl border border-border bg-bg-elevated p-6 transition-[border-color,box-shadow] hover:border-border-hover hover:shadow-sm focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none">
                <span className="text-lg font-semibold text-fg">Espaciado</span>
                <p className="mt-1 text-sm text-fg-muted">19 pasos, de 2 a 160.</p>
                <div className="mt-4 flex items-end gap-1" aria-hidden>
                  {[4, 8, 12, 16, 24, 32, 48].map((v) => (
                    <span key={v} className="w-4 rounded-xs bg-primary-subtle" style={{ height: v }} />
                  ))}
                </div>
              </Link>
              <Link href="/docs/foundations/elevation" className="rounded-2xl border border-border bg-bg-elevated p-6 transition-[border-color,box-shadow] hover:border-border-hover hover:shadow-sm focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none">
                <span className="text-lg font-semibold text-fg">Elevación</span>
                <p className="mt-1 text-sm text-fg-muted">6 niveles de sombra.</p>
                <div className="mt-4 flex gap-3" aria-hidden>
                  {["shadow-xs", "shadow-md", "shadow-xl"].map((c) => (
                    <span key={c} className={`size-10 rounded-lg bg-bg-elevated ${c}`} />
                  ))}
                </div>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section id="como" eyebrow="Cómo está hecho" title="Decisiones que lo mantienen consistente">
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {how.map((h) => (
            <li key={h.title}>
              <h3 className="text-md font-semibold text-fg">{h.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-fg-muted">{h.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-fg-muted">
          <span>Polen · el design system de FDS</span>
          <nav aria-label="Pie de página" className="flex gap-5">
            <Link href="/docs" className="hover:text-fg">Documentación</Link>
            <Link href="/docs/guides/changelog" className="hover:text-fg">Changelog</Link>
            <Link href="/docs/guides/contributing" className="hover:text-fg">Contribuir</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
