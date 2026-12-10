"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { LogoMark } from "@/components/site/logo";
import { easing } from "@/tokens";
import { openSearch } from "@/components/site/command-palette";

gsap.registerPlugin(useGSAP);

const HEADLINE = ["¿Qué", "necesitas", "hacer", "hoy?"];

/** Atajos a las búsquedas más frecuentes de la comunidad */
const SUGGESTIONS = [
  { label: "Descargar el logo", href: "/identidad/logotipo" },
  { label: "Vigilada Mineducación", href: "/identidad/sellos" },
  { label: "Paleta institucional", href: "/identidad/color" },
  { label: "Componentes web", href: "/especialidades/digital/componentes/button" },
  { label: "Pantallas web", href: "/recursos/pantallas-web" },
];

export function Hero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // matchMedia se revierte junto con el contexto del hook
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // El hero consume los tokens de motion — es la demo del sistema
        const tl = gsap.timeline({
          defaults: { ease: easing.enter.value.gsap },
        });
        tl.from("[data-hero-glow]", {
          scale: 0.5,
          autoAlpha: 0,
          duration: 1.6,
          ease: easing.move.value.gsap,
        })
          .from(
            "[data-hero-mark]",
            { y: 24, scale: 0.85, autoAlpha: 0, duration: 0.8 },
            0.1,
          )
          .from(
            "[data-hero-word]",
            { y: 28, autoAlpha: 0, stagger: 0.07, duration: 0.7 },
            0.3,
          )
          .from("[data-hero-sub]", { y: 16, autoAlpha: 0, duration: 0.6 }, 0.7)
          .from(
            "[data-hero-cta]",
            { y: 12, autoAlpha: 0, stagger: 0.08, duration: 0.5 },
            0.85,
          )
          .from("[data-hero-note]", { autoAlpha: 0, duration: 0.8 }, 1.15);
      });
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      aria-label="Presentación"
      className="relative flex flex-col items-center justify-center overflow-hidden px-6 py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          data-hero-glow
          className="size-[36rem] rounded-full bg-primary-subtle blur-3xl dark:opacity-40"
        />
      </div>

      <div className="relative flex max-w-2xl flex-col items-center text-center">
        <div data-hero-mark>
          <LogoMark className="h-16 w-auto text-primary" />
        </div>

        <h1 className="mt-8 text-heading-sm font-medium tracking-tight text-fg sm:text-heading-lg">
          {HEADLINE.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom">
              <span data-hero-word className="inline-block">
                {word}
                {i < HEADLINE.length - 1 ? " " : ""}
              </span>
            </span>
          ))}
        </h1>

        <p data-hero-sub className="mt-5 max-w-xl text-lg leading-8 text-fg-muted">
          Logos, colores, reglas y recursos para comunicar con la marca de la
          Universidad El Bosque, en un solo lugar.
        </p>

        <button
          data-hero-cta
          type="button"
          onClick={() => openSearch()}
          className="mt-9 flex w-full max-w-xl items-center justify-between gap-3 rounded-full border border-border bg-bg-elevated px-5 py-3 text-left text-md text-fg-subtle shadow-xs transition-[border-color,box-shadow] hover:border-border-hover hover:shadow-sm focus-visible:shadow-[0_0_0_2px_var(--focus-ring)] focus-visible:outline-none"
        >
          <span>Busca: «logo vertical», «vigilada», «botón»…</span>
          <kbd className="rounded-sm border border-border px-1.5 py-0.5 font-mono text-xs text-fg-muted">⌘K</kbd>
        </button>

        <ul data-hero-note aria-label="Búsquedas frecuentes" className="mt-5 flex flex-wrap justify-center gap-2">
          {SUGGESTIONS.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="inline-flex rounded-full border border-border px-3 py-1 text-sm text-fg-muted transition-colors hover:border-border-hover hover:text-fg"
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
