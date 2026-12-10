import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/registry/ds/button";
import { DuoIcon } from "@/components/site/duo-icon";
import { LandingHeader } from "@/components/site/landing-header";
import { arrowIcon, palette } from "@/components/site/specialty-entries";

export const metadata: Metadata = {
  title: "Identidad",
  description:
    "La base innegociable de la marca de la Universidad El Bosque: logotipo, sellos obligatorios, color, tipografía y tono.",
};

interface Topic {
  id: string;
  name: string;
  text: string;
  icon: string;
  href: string;
  cta: string;
  /** Página con vacíos del Manual de imagen */
  pending?: boolean;
  style?: CSSProperties;
  featured?: boolean;
}

const topics: Topic[] = [
  {
    id: "logotipo",
    name: "Logotipo",
    text: "El imagotipo, sus tres versiones, el área de reserva, los usos permitidos e indebidos y las descargas.",
    icon: "star-01",
    href: "/identidad/logotipo",
    cta: "Ver el logotipo",
    featured: true,
  },
  {
    id: "sellos",
    name: "Sellos obligatorios",
    text: "Vigilada Mineducación: cuándo es obligatorio y cómo acompaña al logo.",
    icon: "shield-tick",
    href: "/identidad/sellos",
    cta: "Ver sellos",
    style: palette("green", "white"),
  },
  {
    id: "color",
    name: "Color",
    text: "Armonía cromática primaria y secundaria.",
    icon: "palette",
    href: "/identidad/color",
    cta: "Ver color",
    style: palette("orange", "black"),
  },
  {
    id: "la-marca",
    name: "La marca",
    text: "Propósito, enfoque biopsicosocial y origen del símbolo.",
    icon: "book-open-01",
    href: "/identidad/la-marca",
    cta: "Leer",
    style: palette("pink", "black"),
  },
  {
    id: "tipografia",
    name: "Tipografía",
    text: "Familias tipográficas institucionales.",
    icon: "type-01",
    href: "/identidad/tipografia",
    cta: "Ver tipografía",
    pending: true,
    style: palette("blue", "white"),
  },
  {
    id: "tono-y-voz",
    name: "Tono y voz",
    text: "Cómo habla la Universidad: español neutro colombiano.",
    icon: "message-text-square-01",
    href: "/identidad/tono-y-voz",
    cta: "Ver tono y voz",
    pending: true,
    style: palette("violet", "white"),
  },
];

/** Qué significa que esta capa sea innegociable */
const rules = [
  { title: "Se usa tal cual", text: "El logo, el color y los sellos no se redibujan, deforman ni recolorean." },
  { title: "Va en todas las piezas", text: "Vigilada Mineducación acompaña al logo en toda comunicación institucional." },
  {
    title: "Si no hay regla, no se improvisa",
    text: "Cuando un caso no está cubierto, se decide con los criterios.",
    href: "/criterios",
    link: "Ver criterios",
  },
];

/** Resumen de la presentación del Manual de imagen */
const brand = [
  {
    title: "Propósito",
    text: "Contribuir, desde diferentes campos del conocimiento, a la calidad de vida de las personas y las comunidades.",
    href: "/identidad/la-marca#la-marca",
  },
  {
    title: "Diferencial",
    text: "El enfoque Biopsicosocial y Cultural: el ser humano comprendido en su integralidad.",
    href: "/identidad/la-marca#nuestro-diferencial-enfoque-biopsicosocial-y-cultural",
  },
  {
    title: "Origen",
    text: "El logo abstrae un bastón de mando muisca con dos serpientes, conservado en el Museo del Oro.",
    href: "/identidad/la-marca#origen-de-nuestra-identidad-visual",
  },
];

/** Muestra de la armonía primaria (mismas rampas que los tokens) */
const swatches = ["var(--green-9)", "var(--success-9)", "var(--neon-9)", "var(--orange-9)"];

export default function IdentidadPage() {
  return (
    <main className="flex flex-1 flex-col">
      <LandingHeader
        eyebrow="Capa 1 · Innegociable"
        title="Identidad"
        lead="La base de la marca de la Universidad El Bosque. Logotipo, color y sellos son iguales en todos los medios: todo lo demás se apoya en esta capa."
        searchPlaceholder="Busque: «logo vertical», «vigilada», «verde institucional»…"
        jumpsLabel="Ir a un tema de identidad"
        jumps={topics.map((t) => ({ id: t.id, name: t.name, icon: t.icon, style: t.style, href: t.href }))}
      />

      <section aria-label="Temas de identidad" className="mx-auto w-full max-w-6xl px-6 pb-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => (
            <li
              key={t.id}
              style={t.style}
              className={`flex flex-col gap-4 rounded-2xl border border-primary-border bg-primary-faint p-6 ${
                t.featured ? "sm:col-span-2 sm:p-8 lg:row-span-2" : ""
              }`}
            >
              {t.featured ? (
                <span className="flex flex-1 items-center justify-center rounded-xl bg-white p-8">
                  <Image
                    src="/identidad/logo-horizontal-2-lineas.png"
                    alt="Logo de la Universidad El Bosque, versión horizontal a dos líneas"
                    width={590}
                    height={304}
                    className="h-auto max-h-40 w-auto"
                    priority
                  />
                </span>
              ) : (
                <span className="flex items-start justify-between gap-3">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-fg [&_svg]:size-6">
                    <DuoIcon name={t.icon} />
                  </span>
                  {t.id === "color" && (
                    <span className="flex gap-1" aria-hidden>
                      {swatches.map((c) => (
                        <span key={c} className="size-5 rounded-full border border-border" style={{ background: c }} />
                      ))}
                    </span>
                  )}
                  {t.pending && (
                    <span className="inline-flex h-8 items-center gap-2 rounded-full border border-primary-border bg-primary-subtle px-3 text-sm font-medium text-primary-text">
                      <span className="size-2 rounded-full bg-primary" aria-hidden />
                      Pendiente
                    </span>
                  )}
                </span>
              )}
              <span className="flex flex-col gap-1">
                <span className={`font-semibold text-fg ${t.featured ? "text-heading-xs" : "text-lg"}`}>{t.name}</span>
                <span className={`text-fg-muted ${t.featured ? "max-w-md text-md" : "text-sm"}`}>{t.text}</span>
              </span>
              <span className="mt-auto pt-2">
                <Button
                  href={t.href}
                  variant={t.pending ? "tonal" : "fill"}
                  size={t.featured ? "xl" : "lg"}
                  iconMode="outside"
                  iconRight={arrowIcon}
                >
                  {t.cta}
                </Button>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="reglas-title" className="border-y border-border bg-bg-elevated">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <p className="flex items-center gap-2 text-sm font-medium text-fg-muted">
            <span className="size-2.5 rounded-full bg-danger" aria-hidden />
            Innegociable
          </p>
          <h2 id="reglas-title" className="mt-2 text-heading-xs font-medium tracking-tight text-fg">
            Qué significa que no se negocia
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {rules.map((r, i) => (
              <li key={r.title} className="flex flex-col gap-2">
                <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-fg">
                  {i + 1}
                </span>
                <span className="text-lg font-semibold text-fg">{r.title}</span>
                <span className="text-sm text-fg-muted">{r.text}</span>
                {r.href && (
                  <Link href={r.href} className="mt-1 text-sm font-medium text-primary-accent hover:underline">
                    {r.link} →
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="marca-title" className="mx-auto w-full max-w-6xl px-6 py-16">
        <h2 id="marca-title" className="text-heading-xs font-medium tracking-tight text-fg">
          La marca en tres ideas
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {brand.map((b) => (
            <li key={b.title}>
              <Link
                href={b.href}
                className="flex h-full flex-col gap-2 rounded-2xl border border-border bg-bg-elevated p-6 transition-[border-color,box-shadow] hover:border-border-hover hover:shadow-sm focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none"
              >
                <span className="text-lg font-semibold text-fg">{b.title}</span>
                <span className="text-sm text-fg-muted">{b.text}</span>
                <span className="mt-auto pt-2 text-sm font-medium text-primary-accent">Leer más →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
