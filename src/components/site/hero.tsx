"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { LogoMark } from "@/components/site/logo";
import { easing } from "@/tokens";

gsap.registerPlugin(useGSAP);

const HEADLINE = ["Un", "sistema,", "una", "voz", "visual."];

export function Hero({ stats }: { stats: { components: number; roles: number; ramps: number } }) {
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
          Polen es el design system de FDS: tokens, componentes y patrones de
          motion documentados con previews en vivo y código listo para copiar.
        </p>

        <div className="mt-9 flex items-center gap-4">
          <Link
            data-hero-cta
            href="/docs"
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-fg transition-colors hover:bg-primary-hover active:bg-primary-active"
          >
            Explorar la documentación
          </Link>
          <Link
            data-hero-cta
            href="/#componentes"
            className="text-sm font-medium text-primary-accent underline-offset-4 transition-colors hover:text-primary-hover hover:underline"
          >
            Ver los componentes →
          </Link>
        </div>

        <dl data-hero-note className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-fg-muted">
          <div className="flex items-baseline gap-1.5"><dd className="font-medium text-fg">{stats.components}</dd><dt>componentes</dt></div>
          <div className="flex items-baseline gap-1.5"><dd className="font-medium text-fg">{stats.roles}</dd><dt>roles de color</dt></div>
          <div className="flex items-baseline gap-1.5"><dd className="font-medium text-fg">{stats.ramps}</dd><dt>rampas light y dark</dt></div>
        </dl>
      </div>
    </section>
  );
}
