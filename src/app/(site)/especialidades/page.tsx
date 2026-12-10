import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/registry/ds/button";
import { LandingHeader } from "@/components/site/landing-header";
import {
  ComingSoon,
  SpecialtyCta,
  SpecialtyEntries,
  arrowIcon,
  specialties,
  specialtyIcon,
} from "@/components/site/specialty-entries";

export const metadata: Metadata = {
  title: "Especialidades",
  description:
    "Cómo se aplica la identidad de la Universidad El Bosque en cada medio: gráfico, digital, editorial, audiovisual, voz y sonido.",
};

/** Nombre del icono duocolor de cada especialidad (mismo dibujo que en las tarjetas) */
const specialtyIconName = {
  grafico: "pen-tool-02",
  digital: "monitor-01",
  editorial: "book-open-01",
  audiovisual: "clapperboard",
  voz: "microphone-01",
} as const;

/** Cómo encaja la capa 2 entre lo innegociable y la zona gris */
const steps = [
  {
    n: "1",
    title: "La identidad no cambia",
    text: "Logotipo, color y sellos son iguales en todos los medios.",
    href: "/identidad",
    link: "Ver identidad",
    dot: "bg-danger",
  },
  {
    n: "2",
    title: "Cada medio la adapta",
    text: "Cada especialidad explica cómo aplicar esas reglas en su formato.",
    href: "#especialidades",
    link: "Elegir especialidad",
    dot: "bg-warning",
  },
  {
    n: "3",
    title: "Lo que no está, se consulta",
    text: "Si un caso no tiene regla, los criterios muestran cómo decidir o pedir una excepción.",
    href: "/criterios",
    link: "Ver criterios",
    dot: "bg-success",
  },
];

const check = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mt-0.5 size-4 shrink-0">
    <path d="M20 6L9 17L4 12" />
  </svg>
);

export default function EspecialidadesPage() {
  return (
    <main className="flex flex-1 flex-col">
      <LandingHeader
        eyebrow="Capa 2 · Adaptable"
        title="Especialidades"
        lead="La marca de la Universidad El Bosque es una sola, pero no se aplica igual en una valla, en una página web o en un video. Elija su medio y encuentre las reglas que le corresponden."
        searchPlaceholder="Busque: «papelería», «botón», «subtítulos»…"
        jumpsLabel="Ir a una especialidad"
        jumps={specialties.map((s) => ({ id: s.id, name: s.name, icon: specialtyIconName[s.id], style: s.style }))}
      />

      <section id="especialidades" aria-label="Especialidades" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 pb-16">
        <SpecialtyEntries />
      </section>

      {/* Cómo se relaciona con las demás capas */}
      <section aria-labelledby="como-title" className="border-y border-border bg-bg-elevated">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <h2 id="como-title" className="text-heading-xs font-medium tracking-tight text-fg">
            Cómo funciona
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {steps.map((st) => (
              <li key={st.n} className="flex flex-col gap-2">
                <span className="flex items-center gap-2 text-sm font-medium text-fg-muted">
                  <span className={`size-2.5 rounded-full ${st.dot}`} aria-hidden />
                  Paso {st.n}
                </span>
                <span className="text-lg font-semibold text-fg">{st.title}</span>
                <span className="text-sm text-fg-muted">{st.text}</span>
                <Link href={st.href} className="mt-1 text-sm font-medium text-primary-accent hover:underline">
                  {st.link} →
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Detalle de cada especialidad */}
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-16">
        {specialties.map((s) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            style={s.style}
            className="grid scroll-mt-24 gap-8 rounded-3xl border border-primary-border bg-primary-faint p-6 sm:p-10 md:grid-cols-[1fr_1fr]"
          >
            <div className="flex flex-col gap-4">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-fg [&_svg]:size-8">
                {specialtyIcon(s.id)}
              </span>
              <span className="flex flex-wrap items-center gap-3">
                <h2 id={`${s.id}-title`} className="text-heading-xs font-medium tracking-tight text-fg">
                  {s.name}
                </h2>
                {!s.href && <ComingSoon />}
              </span>
              <p className="max-w-md text-md text-fg-muted">{s.text}</p>
              <div className="mt-auto pt-4">
                {s.href ? (
                  <SpecialtyCta s={s} size="xl" />
                ) : (
                  <Button href="/gobernanza/contribuir" variant="stroke" size="lg" iconMode="outside" iconRight={arrowIcon}>
                    Proponer contenido
                  </Button>
                )}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-fg">{s.href ? "Qué encuentra" : "Qué incluirá"}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {s.includes.map((item) => (
                  <li key={item} className="flex gap-3 rounded-xl border border-primary-border bg-bg-elevated p-4 text-sm text-fg">
                    <span className="text-primary-text">{check}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
