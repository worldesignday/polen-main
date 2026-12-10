import Link from "next/link";
import { Hero } from "@/components/site/hero";
import { LayersVideo } from "@/components/site/layers-video";
import { componentStatus } from "@/registry/status";

/** Puertas por perfil: cada perfil entra por la capa que más usa */
const profiles = [
  {
    title: "Áreas y facultades",
    quote: "«Necesito una pieza hoy»",
    cta: "Recursos y pantallas listas",
    href: "/recursos",
  },
  {
    title: "Docentes, estudiantes y externos",
    quote: "«¿Cómo pongo el logo?»",
    cta: "Logotipo y sellos",
    href: "/identidad/logotipo",
  },
  {
    title: "Desarrolladores web",
    quote: "«¿Qué token o componente uso?»",
    cta: "Especialidades / Digital",
    href: "/especialidades/digital",
  },
  {
    title: "Equipo CDC",
    quote: "«¿Puedo romper una regla?»",
    cta: "Criterios y gobernanza",
    href: "/gobernanza",
  },
];

const componentsDone = componentStatus.filter((c) => c.code === "done").length;

const news = [
  {
    title: "Nueva capa: Identidad",
    text: "El Manual de imagen ya vive en Polen: logotipo, sellos y color institucional.",
    href: "/identidad",
    meta: "Identidad",
  },
  {
    title: "Polen se organiza por capas",
    text: "La documentación digital pasó a Especialidades / Digital. Los enlaces anteriores redirigen solos.",
    href: "/gobernanza/novedades",
    meta: "Gobernanza",
  },
  {
    title: `${componentsDone} componentes en código`,
    text: "Qué existe hoy en Figma, en código y en la documentación, y qué falta.",
    href: "/gobernanza/estado",
    meta: "Especialidades / Digital",
  },
];

const card =
  "flex h-full flex-col gap-2 rounded-2xl border border-border bg-bg-elevated p-6 transition-[border-color,box-shadow] hover:border-border-hover hover:shadow-sm focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none";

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
      <Hero />

      <Section id="perfiles" eyebrow="Empezar" title="Entre según su perfil" text="Cada perfil ve primero lo que necesita, no todo el manual.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profiles.map((p) => (
            <li key={p.title}>
              <Link href={p.href} className={card}>
                <span className="text-lg font-semibold text-fg">{p.title}</span>
                <span className="text-sm text-fg-muted">{p.quote}</span>
                <span className="mt-auto pt-3 text-sm font-medium text-primary-accent">{p.cta} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="capas" eyebrow="El sistema" title="Un sistema por capas" text="Un minuto y medio para entender cómo está organizado Polen: de lo innegociable a lo listo para usar.">
        <LayersVideo />
      </Section>

      <Section id="novedades" eyebrow="Novedades" title="Lo más reciente">
        <ul className="grid gap-4 sm:grid-cols-3">
          {news.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className={card}>
                <span className="text-xs font-medium uppercase tracking-wide text-fg-subtle">{n.meta}</span>
                <span className="text-lg font-semibold text-fg">{n.title}</span>
                <span className="text-sm text-fg-muted">{n.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
