import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/registry/ds/button";
import { DuoIcon } from "@/components/site/duo-icon";
import { ComingSoon, arrowIcon, palette } from "@/components/site/specialty-entries";

export const metadata: Metadata = {
  title: "Recursos",
  description:
    "Piezas y plantillas listas para usar con la marca de la Universidad El Bosque: logotipo, pantallas web, plantillas de oficina, banners, eventos y co-branding.",
};

/** Nivel de acceso previsto (solo visual: hoy todo es público) */
const access = {
  P: "Público",
  U: "Login UEB",
} as const;

interface Resource {
  id: string;
  name: string;
  text: string;
  icon: string;
  includes: string[];
  access: keyof typeof access;
  /** Sin href: aún no hay archivos */
  href?: string;
  cta?: string;
  note?: string;
  /** Sin paleta: usa el primary de Polen */
  style?: CSSProperties;
  featured?: boolean;
}

/** El logo va primero: es lo que más se pide */
const resources: Resource[] = [
  {
    id: "logotipo",
    name: "Logotipo",
    text: "Las versiones oficiales del logo de la Universidad, listas para descargar.",
    icon: "star-01",
    includes: ["Horizontal a dos líneas", "Central a dos líneas", "Horizontal a una línea"],
    access: "P",
    href: "/identidad/logotipo",
    cta: "Descargar el logo",
    note: "Provisional: PNG del manual. Faltan los originales en SVG y PDF.",
    featured: true,
  },
  {
    id: "pantallas-web",
    name: "Pantallas web",
    text: "Login, dashboard, listado, configuración y checkout listos para copiar.",
    icon: "browser",
    includes: ["Login", "Dashboard", "Listado", "Configuración", "Checkout"],
    access: "P",
    href: "/recursos/pantallas-web",
    cta: "Ver pantallas",
    style: palette("green", "white"),
  },
  {
    id: "oficina",
    name: "Plantillas de oficina",
    text: "Presentaciones, cartas y documentos con la marca aplicada.",
    icon: "presentation-chart-01",
    includes: ["Presentaciones", "Cartas y memorandos", "Documentos e informes"],
    access: "U",
    style: palette("blue", "white"),
  },
  {
    id: "banners",
    name: "Banners y redes",
    text: "Formatos para redes sociales y web.",
    icon: "announcement-02",
    includes: ["Publicaciones para redes", "Historias", "Banners web"],
    access: "U",
    style: palette("pink", "black"),
  },
  {
    id: "eventos",
    name: "Eventos",
    text: "Escarapelas, pendones y backings.",
    icon: "ticket-01",
    includes: ["Escarapelas", "Pendones", "Backings"],
    access: "U",
    style: palette("orange", "black"),
  },
  {
    id: "co-branding",
    name: "Co-branding",
    text: "Composiciones con aliados y patrocinadores.",
    icon: "link-01",
    includes: ["Logo con aliados", "Logo con patrocinadores"],
    access: "U",
    style: palette("violet", "white"),
  },
];

const steps = [
  { n: "1", title: "Elija el recurso", text: "Busque el tipo de pieza que necesita hacer." },
  { n: "2", title: "Descárguelo o cópielo", text: "Úselo tal cual: ya cumple las reglas de identidad." },
  {
    n: "3",
    title: "¿Necesita adaptarlo?",
    text: "Si el recurso no se ajusta a su caso, revise los criterios antes de modificarlo.",
    href: "/criterios",
    link: "Ver criterios",
  },
];

function AccessBadge({ level }: { level: keyof typeof access }) {
  return (
    <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-bg-elevated px-3 text-sm text-fg-muted">
      <span className="font-mono text-xs font-medium text-fg">{level}</span>
      {access[level]}
    </span>
  );
}

function ResourceCta({ r, size }: { r: Resource; size: "lg" | "xl" }) {
  return r.href ? (
    <Button href={r.href} size={size} iconMode="outside" iconRight={arrowIcon}>
      {r.cta}
    </Button>
  ) : (
    <Button href={`#${r.id}`} variant="tonal" size={size} iconMode="outside" iconRight={arrowIcon}>
      Ver qué incluirá
    </Button>
  );
}

export default function RecursosPage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-6xl px-6 pb-12 pt-16 sm:pt-24">
        <p className="text-xs font-medium uppercase tracking-sm text-primary-accent">Capa 5 · Listo para usar</p>
        <h1 className="mt-3 text-heading-md font-medium tracking-tight text-fg">Recursos</h1>
        <p className="mt-4 max-w-2xl text-lg text-fg-muted">
          Piezas y plantillas con la marca ya aplicada. Si necesita hacer una pieza hoy, empiece aquí: descargue, complete
          y publique.
        </p>
        <nav aria-label="Ir a un tipo de recurso" className="mt-8 flex flex-wrap gap-3">
          {resources.map((r) => (
            <a
              key={r.id}
              href={`#${r.id}`}
              style={r.style}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-primary-border bg-primary-subtle pl-1.5 pr-4 text-sm font-medium text-primary-text transition-colors hover:bg-primary-subtle-hover focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-fg [&_svg]:size-4">
                <DuoIcon name={r.icon} />
              </span>
              {r.name}
            </a>
          ))}
        </nav>
      </section>

      {/* Tarjetas por tipo de recurso */}
      <section aria-label="Tipos de recursos" className="mx-auto w-full max-w-6xl px-6 pb-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((r) => (
            <li
              key={r.id}
              style={r.style}
              className={`flex flex-col gap-4 rounded-2xl border border-primary-border bg-primary-faint p-6 ${
                r.featured ? "sm:col-span-2 sm:p-8 lg:row-span-2 lg:justify-center" : ""
              }`}
            >
              <span className="flex items-start justify-between gap-3">
                <span
                  className={`flex items-center justify-center rounded-xl bg-primary text-primary-fg ${
                    r.featured ? "size-16 [&_svg]:size-8" : "size-12 [&_svg]:size-6"
                  }`}
                >
                  <DuoIcon name={r.icon} />
                </span>
                {r.href ? <AccessBadge level={r.access} /> : <ComingSoon />}
              </span>
              <span className="flex flex-col gap-1">
                <span className={`font-semibold text-fg ${r.featured ? "text-heading-xs" : "text-lg"}`}>{r.name}</span>
                <span className={`text-fg-muted ${r.featured ? "max-w-md text-md" : "text-sm"}`}>{r.text}</span>
              </span>
              <span className="mt-auto pt-2">
                <ResourceCta r={r} size={r.featured ? "xl" : "lg"} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="como-title" className="border-y border-border bg-bg-elevated">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <h2 id="como-title" className="text-heading-xs font-medium tracking-tight text-fg">
            Cómo usar los recursos
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {steps.map((st) => (
              <li key={st.n} className="flex flex-col gap-2">
                <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-fg">
                  {st.n}
                </span>
                <span className="text-lg font-semibold text-fg">{st.title}</span>
                <span className="text-sm text-fg-muted">{st.text}</span>
                {st.href && (
                  <Link href={st.href} className="mt-1 text-sm font-medium text-primary-accent hover:underline">
                    {st.link} →
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Detalle de cada tipo */}
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-16">
        {resources.map((r) => (
          <section
            key={r.id}
            id={r.id}
            aria-labelledby={`${r.id}-title`}
            style={r.style}
            className="grid scroll-mt-24 gap-8 rounded-3xl border border-primary-border bg-primary-faint p-6 sm:p-10 md:grid-cols-2"
          >
            <div className="flex flex-col gap-4">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-fg [&_svg]:size-8">
                <DuoIcon name={r.icon} />
              </span>
              <span className="flex flex-wrap items-center gap-3">
                <h2 id={`${r.id}-title`} className="text-heading-xs font-medium tracking-tight text-fg">
                  {r.name}
                </h2>
                {r.href ? null : <ComingSoon />}
                <AccessBadge level={r.access} />
              </span>
              <p className="max-w-md text-md text-fg-muted">{r.text}</p>
              {r.note && <p className="max-w-md text-sm text-fg-muted">{r.note}</p>}
              <div className="mt-auto pt-4">
                {r.href ? (
                  <ResourceCta r={r} size="xl" />
                ) : (
                  <Button href="/gobernanza/contribuir" variant="stroke" size="lg" iconMode="outside" iconRight={arrowIcon}>
                    Proponer un recurso
                  </Button>
                )}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-fg">{r.href ? "Qué encuentra" : "Qué incluirá"}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {r.includes.map((item) => (
                  <li key={item} className="flex gap-3 rounded-xl border border-primary-border bg-bg-elevated p-4 text-sm text-fg">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-0.5 size-4 shrink-0 text-primary-text">
                      <path d="M20 6L9 17L4 12" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <p className="mx-auto w-full max-w-6xl px-6 pb-16 text-sm text-fg-muted">
        Los niveles de acceso (P · Público, U · Login UEB) muestran cómo funcionará la versión final. Por ahora todo es
        público.
      </p>
    </main>
  );
}
