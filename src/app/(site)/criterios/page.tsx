import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/registry/ds/button";
import { DuoIcon } from "@/components/site/duo-icon";
import { LandingHeader } from "@/components/site/landing-header";
import { ComingSoon, arrowIcon, palette } from "@/components/site/specialty-entries";

export const metadata: Metadata = {
  title: "Criterios",
  description: "La zona gris: cómo decidir cuando una regla de la marca no resuelve su caso.",
};

interface Tool {
  id: string;
  name: string;
  text: string;
  icon: string;
  includes: string[];
  style?: CSSProperties;
  featured?: boolean;
}

/** Herramientas previstas para la capa 3 (aún sin contenido) */
const tools: Tool[] = [
  {
    id: "casos",
    name: "Casos publicados",
    text: "Decisiones reales del Centro de Diseño y Comunicación (CDC), con la pieza y la razón de cada una.",
    icon: "folder-check",
    includes: ["La pieza antes y después", "Qué regla estaba en tensión", "Qué se decidió y por qué"],
    featured: true,
  },
  {
    id: "matriz",
    name: "Matriz de tensión",
    text: "Qué pesa más cuando dos reglas chocan.",
    icon: "scales-01",
    includes: ["Legibilidad", "Reconocimiento de la marca", "Obligación legal", "Contexto de la pieza"],
    style: palette("blue", "white"),
  },
  {
    id: "arboles",
    name: "Árboles de decisión",
    text: "Preguntas paso a paso para las situaciones más frecuentes.",
    icon: "dataflow-03",
    includes: ["Co-branding", "Fondos fotográficos", "Formatos muy pequeños", "Piezas de terceros"],
    style: palette("orange", "black"),
  },
  {
    id: "excepcion",
    name: "Solicitud de excepción",
    text: "Un formulario con trazabilidad y tiempos de respuesta.",
    icon: "clipboard-check",
    includes: ["Formulario de solicitud", "Seguimiento del caso", "Tiempos de respuesta"],
    style: palette("violet", "white"),
  },
];

const steps = [
  { title: "Revise la identidad", text: "Logotipo, color y sellos no cambian en ningún caso.", href: "/identidad", link: "Ir a identidad" },
  { title: "Revise su especialidad", text: "Cada medio tiene reglas para aplicar la marca.", href: "/especialidades", link: "Ir a especialidades" },
  { title: "Si nada lo resuelve, está aquí", text: "Esa es la zona gris: un caso que necesita criterio, no improvisación." },
];

export default function CriteriosPage() {
  return (
    <main className="flex flex-1 flex-col">
      <LandingHeader
        eyebrow="Capa 3 · Zona gris"
        title="Criterios"
        lead="Ninguna regla prevé todos los casos. Cuando la identidad y su especialidad no resuelven lo que necesita, aquí encuentra cómo decidir o cómo pedir una excepción."
        searchPlaceholder="Busque: «co-branding», «fondo fotográfico», «tamaño mínimo»…"
        jumpsLabel="Ir a una herramienta de criterios"
        jumps={tools.map((t) => ({ id: t.id, name: t.name, icon: t.icon, style: t.style }))}
      />

      {/* Mientras la capa se construye */}
      <section aria-labelledby="ahora-title" className="mx-auto w-full max-w-6xl px-6 pb-12">
        <div
          style={palette("green", "white")}
          className="flex flex-col gap-4 rounded-2xl border border-primary-border bg-primary-faint p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-fg [&_svg]:size-6">
              <DuoIcon name="mail-01" />
            </span>
            <div>
              <h2 id="ahora-title" className="text-lg font-semibold text-fg">
                ¿Tiene un caso hoy?
              </h2>
              <p className="mt-1 max-w-xl text-sm text-fg-muted">
                Mientras esta capa se construye, escriba al Centro de Diseño y Comunicación (CDC) con la pieza y la
                duda. No improvise una versión del logo.
              </p>
            </div>
          </div>
          <Button href="/identidad/logotipo" variant="stroke" size="lg" iconMode="outside" iconRight={arrowIcon}>
            Repasar los usos del logo
          </Button>
        </div>
      </section>

      <section aria-label="Herramientas de criterios" className="mx-auto w-full max-w-6xl px-6 pb-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <li
              key={t.id}
              style={t.style}
              className={`flex flex-col gap-4 rounded-2xl border border-primary-border bg-primary-faint p-6 ${
                t.featured ? "sm:col-span-2 sm:p-8 lg:col-span-3" : ""
              }`}
            >
              <span className="flex items-start justify-between gap-3">
                <span
                  className={`flex items-center justify-center rounded-xl bg-primary text-primary-fg ${
                    t.featured ? "size-16 [&_svg]:size-8" : "size-12 [&_svg]:size-6"
                  }`}
                >
                  <DuoIcon name={t.icon} />
                </span>
                <ComingSoon />
              </span>
              <span className="flex flex-col gap-1">
                <span className={`font-semibold text-fg ${t.featured ? "text-heading-xs" : "text-lg"}`}>{t.name}</span>
                <span className={`text-fg-muted ${t.featured ? "max-w-md text-md" : "text-sm"}`}>{t.text}</span>
              </span>
              <span className="mt-auto pt-2">
                <Button
                  href={`#${t.id}`}
                  variant={t.featured ? "fill" : "tonal"}
                  size={t.featured ? "xl" : "lg"}
                  iconMode="outside"
                  iconRight={arrowIcon}
                >
                  Ver qué incluirá
                </Button>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cuando-title" className="border-y border-border bg-bg-elevated">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <p className="flex items-center gap-2 text-sm font-medium text-fg-muted">
            <span className="size-2.5 rounded-full bg-success" aria-hidden />
            Exploratorio
          </p>
          <h2 id="cuando-title" className="mt-2 text-heading-xs font-medium tracking-tight text-fg">
            Cuándo llegar a criterios
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {steps.map((st, i) => (
              <li key={st.title} className="flex flex-col gap-2">
                <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-fg">
                  {i + 1}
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

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-16">
        {tools.map((t) => (
          <section
            key={t.id}
            id={t.id}
            aria-labelledby={`${t.id}-title`}
            style={t.style}
            className="grid scroll-mt-24 gap-8 rounded-3xl border border-primary-border bg-primary-faint p-6 sm:p-10 md:grid-cols-2"
          >
            <div className="flex flex-col gap-4">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-fg [&_svg]:size-8">
                <DuoIcon name={t.icon} />
              </span>
              <span className="flex flex-wrap items-center gap-3">
                <h2 id={`${t.id}-title`} className="text-heading-xs font-medium tracking-tight text-fg">
                  {t.name}
                </h2>
                <ComingSoon />
              </span>
              <p className="max-w-md text-md text-fg-muted">{t.text}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-fg">Qué incluirá</p>
              <ul className="mt-4 flex flex-col gap-3">
                {t.includes.map((item) => (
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
    </main>
  );
}
