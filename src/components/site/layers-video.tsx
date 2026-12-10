"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ramps, easing } from "@/tokens";
import { layers, flexibilityLabel, type Flexibility } from "@/lib/layers";

gsap.registerPlugin(useGSAP);

/**
 * Video «Polen, un sistema por capas» (guion, versión 1), animado en código.
 * Dura lo que dura la narración (≈1:25). La narración (voz Clara, Lift) son 11 audios, uno por bloque del
 * guion, en /public/video/capas: cada uno arranca con su escena aunque se
 * adelante o retroceda. También va como subtítulos y como transcripción. El fotograma inicial (póster) muestra la pirámide completa,
 * así la sección comunica aunque nadie le dé play.
 */

/** Narración (guion v1): texto y duración del audio de cada bloque, en segundos */
const narration = [
  { clip: 4.93, text: "¿Dónde está el logo en alta? ¿Puedo cambiarle el color? ¿Esta pieza lleva Vigilada?" },
  { clip: 6.11, text: "Las respuestas estaban repartidas en correos, carpetas y versiones que ya no sirven." },
  { clip: 7.66, text: "Por eso nace Polen: el ecosistema de marca de la Universidad El Bosque. Un solo lugar, organizado por capas." },
  { clip: 7.89, text: "En la base está la identidad: el logotipo, el color y los sellos obligatorios. Es innegociable: no cambia según la pieza." },
  { clip: 7.83, text: "Encima, las especialidades: cómo se aplica la marca en lo gráfico, lo editorial, lo audiovisual y lo digital." },
  { clip: 6.51, text: "Cuando una regla no alcanza, están los criterios: casos reales y un camino claro para pedir una excepción." },
  { clip: 6.7, text: "La capa de IA define el uso ético de la inteligencia artificial y traerá herramientas para revisar piezas." },
  { clip: 4.91, text: "Y arriba, lo listo para usar: plantillas y pantallas que se irán sumando." },
  { clip: 8.34, text: "Atravesando todo, la gobernanza: quién decide y qué cambió. Y un semáforo indica cuánto se puede adaptar cada capa." },
  { clip: 7.73, text: "Cada perfil entra por su puerta: quien necesita una pieza hoy va a recursos; quien pregunta por el logo, a identidad." },
  { clip: 3.88, text: "Polen: una sola fuente de marca para toda la comunidad." },
];

/** La voz entra un instante después del corte de escena */
const AUDIO_DELAY = 0.3;
/** Respiro entre el final de una frase y la escena siguiente */
const BREATH = 0.8;
/** El cierre se sostiene un poco más */
const END_HOLD = 2;

/** Cada escena dura lo que su voz: sin silencios largos */
const captions = narration.reduce<{ start: number; end: number; text: string }[]>((acc, n, i) => {
  const start = acc.length ? acc[acc.length - 1].end : 0;
  const tail = i === narration.length - 1 ? END_HOLD : BREATH;
  acc.push({ start, end: +(start + AUDIO_DELAY + n.clip + tail).toFixed(2), text: n.text });
  return acc;
}, []);
/** Inicio de cada escena */
const S = captions.map((cap) => cap.start);
const DURATION = captions[captions.length - 1].end;
/** Segundo que se muestra antes de reproducir: pirámide completa + semáforo */
const POSTER_TIME = S[8] + 7;

/** Colores fijos (rampas light): el video se ve igual en modo claro y oscuro */
const c = (ramp: string, step: number) => {
  const r = ramps.find((x) => x.name === ramp);
  return r ? r.light[String(step) as keyof typeof r.light].value : "#000";
};
const INK = c("Grey", 12);
const MUTED = c("Grey", 11);

const semaforo: Record<Exclude<Flexibility, "transversal">, string> = {
  innegociable: c("Danger", 9),
  adaptable: c("Yellow", 9),
  exploratorio: c("Success", 9),
};


const questions = ["¿Dónde está el logo en alta?", "¿Puedo cambiarle el color?", "¿Esta pieza lleva Vigilada?"];
const files = [
  { name: "logo_final_v3.png", x: 8, y: 14, r: -6 },
  { name: "logo_FINAL_ok.jpg", x: 62, y: 10, r: 5 },
  { name: "RE: RE: colores??", x: 36, y: 30, r: -3 },
  { name: "manual_2019.pdf", x: 70, y: 40, r: 7 },
  { name: "vigilada (1).png", x: 12, y: 46, r: 4 },
  { name: "plantilla_vieja.pptx", x: 42, y: 56, r: -5 },
];

/** Pirámide: índice 0 = base (Identidad) */
const pyramid = layers.filter((l) => l.level > 0).sort((a, b) => a.level - b.level);
const governance = layers.find((l) => l.level === 0)!;
const blockStyle = [
  { bg: c("Green", 11), fg: "#fff", width: 64 },
  { bg: c("Green", 9), fg: "#fff", width: 55 },
  { bg: c("Success", 9), fg: "#fff", width: 46 },
  { bg: c("Success", 5), fg: INK, width: 37 },
  { bg: c("Orange", 4), fg: INK, width: 28 },
];
const BLOCK_H = 9;
const BLOCK_GAP = 1.2;
const PYRAMID_BOTTOM = 19;
const blockBottom = (i: number) => PYRAMID_BOTTOM + i * (BLOCK_H + BLOCK_GAP);

/** Perfiles: lado, texto y capa a la que llevan (índice en `pyramid`) */
const profiles = [
  { side: "left", y: 58, who: "Áreas y facultades", to: "Recursos", target: 4 },
  { side: "left", y: 30, who: "Docentes y estudiantes", to: "Identidad", target: 0 },
  { side: "right", y: 58, who: "Desarrolladores web", to: "Digital", target: 1 },
  { side: "right", y: 30, who: "Equipo CDC", to: "Criterios", target: 2 },
] as const;

/** Un audio por bloque de narración */
const audioSrc = (i: number) => `/video/capas/${String(i + 1).padStart(2, "0")}.m4a`;

const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

function Chip({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <span
      className="inline-flex items-center gap-[0.4em] whitespace-nowrap rounded-full bg-white px-[0.7em] py-[0.25em] font-medium"
      style={{ color: INK, ...style }}
    >
      {children}
    </span>
  );
}

/** Contenido que aparece dentro de cada bloque */
function BlockDetail({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <>
          <span data-v="d0" className="inline-flex h-[2.2em] items-center rounded-md bg-white px-[0.5em]">
            <Image src="/identidad/logo-horizontal-1-linea.png" alt="" width={639} height={185} className="h-[1.8em] w-auto" />
          </span>
          <span data-v="d0" className="inline-flex gap-[0.2em]">
            {[c("Green", 9), c("Success", 9), c("Neon", 9), c("Orange", 9)].map((col) => (
              <span key={col} className="size-[1.3em] rounded-full border-2 border-white" style={{ background: col }} />
            ))}
          </span>
          <span data-v="d0"><Chip>Vigilada Mineducación</Chip></span>
        </>
      );
    case 1:
      return (
        <>
          {["Gráfico", "Editorial", "Audiovisual", "Digital"].map((s) => (
            <span data-v="d1" key={s}><Chip>{s}</Chip></span>
          ))}
        </>
      );
    case 2:
      return (
        <>
          <span data-v="d2"><Chip>¿Caso nuevo?</Chip></span>
          <span data-v="d2" aria-hidden>→</span>
          <span data-v="d2"><Chip style={{ background: c("Grey", 12), color: "#fff" }}>Solicitar excepción</Chip></span>
        </>
      );
    case 3:
      return (
        <span data-v="d3" className="relative inline-flex h-[2.2em] w-[7em] items-center justify-center overflow-hidden rounded-md bg-white" style={{ color: INK }}>
          <span className="font-medium">Verificador</span>
          <span data-v="scan" className="absolute inset-y-0 left-0 w-[0.25em]" style={{ background: c("Neon", 9) }} />
        </span>
      );
    default:
      return (
        <>
          {["Web", "Slides", "Pendón"].map((s) => (
            <span data-v="d4" key={s} className="inline-flex h-[2.2em] w-[3.6em] items-end justify-center rounded-sm bg-white pb-[0.15em] text-[0.8em] font-medium" style={{ color: MUTED }}>
              {s}
            </span>
          ))}
        </>
      );
  }
}

export function LayersVideo() {
  const scope = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(POSTER_TIME);
  const [sound, setSound] = useState(true);

  // Narración: se maneja con refs porque la consulta el onUpdate de GSAP
  const audios = useRef<HTMLAudioElement[]>([]);
  const soundOn = useRef(true);
  const playingRef = useRef(false);
  const currentClip = useRef(-1);

  const stopAudio = () => {
    audios.current.forEach((a) => a.pause());
    currentClip.current = -1;
  };

  /** Pone a sonar el clip que corresponde al segundo `now` del video */
  const syncAudio = (now: number) => {
    if (!playingRef.current || !soundOn.current) {
      stopAudio();
      return;
    }
    if (audios.current.length === 0) {
      audios.current = captions.map((_, i) => {
        const a = new Audio(audioSrc(i));
        a.preload = "auto";
        return a;
      });
    }
    const idx = captions.findIndex((cap) => now >= cap.start && now < cap.end);
    if (idx === currentClip.current) return;
    stopAudio();
    currentClip.current = idx;
    if (idx < 0) return;
    const clip = audios.current[idx];
    const offset = now - captions[idx].start - AUDIO_DELAY;
    if (clip.duration && offset >= clip.duration) return;
    const start = () => {
      if (currentClip.current !== idx || !playingRef.current) return;
      clip.currentTime = Math.max(0, now - captions[idx].start - AUDIO_DELAY);
      clip.play().catch(() => {});
    };
    if (offset < 0) window.setTimeout(start, -offset * 1000);
    else start();
  };

  useEffect(() => () => audios.current.forEach((a) => a.pause()), []);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      /** Con movimiento reducido solo hay fundidos */
      const mv = <T extends gsap.TweenVars>(vars: T): T => {
        if (!reduce) return vars;
        const { x, y, scale, rotation, xPercent, yPercent, ...rest } = vars as gsap.TweenVars;
        void x; void y; void scale; void rotation; void xPercent; void yPercent;
        return rest as T;
      };
      const ease = easing.enter.value.gsap;
      const t = gsap.timeline({
        paused: true,
        defaults: { ease, duration: 0.6 },
        onUpdate() {
          const now = this.time();
          setTime((prev) => (Math.floor(prev * 4) === Math.floor(now * 4) ? prev : now));
          syncAudio(now);
        },
        onComplete() {
          playingRef.current = false;
          stopAudio();
          setPlaying(false);
        },
      });

      // Estado inicial: todo oculto
      gsap.set("[data-v]", { autoAlpha: 0 });
      gsap.set("[data-v='scan']", { autoAlpha: 1, x: 0 });

      // Escena 1 — preguntas que se apilan, al ritmo de la voz
      gsap.utils.toArray<HTMLElement>("[data-v='q']").forEach((el, i) => {
        t.fromTo(el, mv({ autoAlpha: 0, y: 24 }), mv({ autoAlpha: 1, y: 0 }), S[0] + 0.3 + i * 1.6);
      });
      // Escena 2 — las preguntas se vuelven archivos dispersos
      t.to("[data-v='q']", mv({ autoAlpha: 0, y: -16, stagger: 0.1 }), S[1]);
      gsap.utils.toArray<HTMLElement>("[data-v='file']").forEach((el, i) => {
        t.fromTo(el, mv({ autoAlpha: 0, scale: 0.6 }), mv({ autoAlpha: 1, scale: 1, ease: "back.out(1.6)" }), S[1] + 0.4 + i * 0.8);
      });
      // Escena 3 — todo converge en el logo y nace Polen
      t.to("[data-v='file']", mv({ autoAlpha: 0, scale: 0.2, left: "45%", top: "35%", duration: 1.2, ease: "power2.in", stagger: 0.05 }), S[2]);
      t.fromTo("[data-v='logo']", mv({ autoAlpha: 0, scale: 0.7 }), mv({ autoAlpha: 1, scale: 1, duration: 0.9 }), S[2] + 1.2);
      t.fromTo("[data-v='polen']", mv({ autoAlpha: 0, y: 20 }), mv({ autoAlpha: 1, y: 0 }), S[2] + 2.4);
      t.to(["[data-v='logo']", "[data-v='polen']"], mv({ autoAlpha: 0, y: -30, duration: 0.6 }), S[3] - 0.6);

      // Escenas 4–8 — la pirámide se construye de abajo hacia arriba
      S.slice(3, 8).forEach((s, i) => {
        t.fromTo(`[data-v='b${i}']`, mv({ autoAlpha: 0, y: -60 }), mv({ autoAlpha: 1, y: 0, duration: 0.8, ease: "bounce.out" }), s);
        t.fromTo(`[data-v='tag${i}']`, mv({ autoAlpha: 0, scale: 0.6 }), mv({ autoAlpha: 1, scale: 1 }), s + 0.9);
        t.fromTo(`[data-v='d${i}']`, mv({ autoAlpha: 0, y: 8 }), mv({ autoAlpha: 1, y: 0, stagger: 1 }), s + 1.6);
      });
      t.fromTo("[data-v='soon']", { autoAlpha: 0 }, { autoAlpha: 1 }, S[6] + 2.4);
      // Barrido del verificador (IA)
      t.fromTo("[data-v='scan']", { left: "0%" }, { left: "96%", duration: 1.6, ease: "none", repeat: 1, yoyo: true }, S[6] + 2.8);

      // Escena 9 — gobernanza y semáforo
      t.fromTo("[data-v='gov']", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, S[8] + 0.3);
      t.fromTo("[data-v='light']", mv({ autoAlpha: 0, x: 20 }), mv({ autoAlpha: 1, x: 0, stagger: 0.7 }), S[8] + 4.4);

      // Escena 10 — perfiles; cada uno ilumina su capa
      t.to("[data-v='light']", { autoAlpha: 0 }, S[9]);
      profiles.forEach((p, i) => {
        const at = S[9] + 0.5 + i * 1.8;
        t.fromTo(`[data-v='p${i}']`, mv({ autoAlpha: 0, x: p.side === "left" ? -30 : 30 }), mv({ autoAlpha: 1, x: 0 }), at);
        t.fromTo(
          `[data-v='b${p.target}']`,
          { boxShadow: `0 0 0 0px ${c("Orange", 9)}` },
          { boxShadow: `0 0 0 4px ${c("Orange", 9)}`, duration: 0.4, yoyo: true, repeat: 1 },
          at + 0.3,
        );
      });

      // Escena 11 — cierre
      t.fromTo("[data-v='end']", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, S[10]);
      t.fromTo("[data-v='end-item']", mv({ autoAlpha: 0, y: 16 }), mv({ autoAlpha: 1, y: 0, stagger: 0.5 }), S[10] + 0.5);
      t.set({}, {}, DURATION);

      t.seek(POSTER_TIME, false);
      tl.current = t;
    },
    { scope },
  );

  const play = () => {
    const t = tl.current;
    if (!t) return;
    if (!started || t.progress() === 1) t.seek(0);
    setStarted(true);
    playingRef.current = true;
    currentClip.current = -1;
    t.play();
    setPlaying(true);
  };
  const pause = () => {
    tl.current?.pause();
    playingRef.current = false;
    stopAudio();
    setPlaying(false);
  };
  const toggleSound = () => {
    soundOn.current = !soundOn.current;
    setSound(soundOn.current);
    currentClip.current = -1;
    if (tl.current) syncAudio(tl.current.time());
  };
  const seek = (s: number) => {
    const t = tl.current;
    if (!t) return;
    setStarted(true);
    currentClip.current = -1; // obliga a resincronizar la narración
    t.seek(s, false);
    setTime(s);
  };

  const caption = started ? captions.find((cap) => time >= cap.start && time < cap.end)?.text : undefined;

  return (
    <figure className="flex flex-col gap-3">
      <div
        ref={scope}
        className="@container relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-white"
        style={{ color: INK }}
      >
        <div className="absolute inset-0 text-[1.35cqw]">
          {/* 0:00 — preguntas */}
          <div className="absolute inset-x-[10%] top-[12%] flex flex-col items-start gap-[1.2cqw]">
            {questions.map((q, i) => (
              <span
                key={q}
                data-v="q"
                className="rounded-2xl rounded-bl-sm px-[1.4em] py-[0.7em] text-[2cqw] font-medium shadow-md"
                style={{ background: c("Grey", 3), marginLeft: `${i * 14}%` }}
              >
                {q}
              </span>
            ))}
          </div>

          {/* 0:08 — archivos dispersos */}
          {files.map((f) => (
            <span
              key={f.name}
              data-v="file"
              className="absolute flex items-center gap-[0.5em] rounded-lg border px-[0.9em] py-[0.6em] font-mono text-[1.3cqw] shadow-sm"
              style={{ left: `${f.x}%`, top: `${f.y}%`, rotate: `${f.r}deg`, borderColor: c("Grey", 6), background: "#fff" }}
            >
              <span className="h-[1.4em] w-[1.1em] rounded-[2px]" style={{ background: c("Grey", 6) }} />
              {f.name}
            </span>
          ))}

          {/* 0:18 — Polen */}
          <div className="absolute inset-x-0 top-[14%] flex flex-col items-center gap-[1.5cqw]">
            <span data-v="logo">
              <Image src="/identidad/logo-central-2-lineas.png" alt="" width={268} height={353} className="h-[18cqw] w-auto" />
            </span>
            <span data-v="polen" className="flex flex-col items-center">
              <span className="text-[4.5cqw] font-semibold tracking-tight">Polen</span>
              <span className="text-[1.8cqw]" style={{ color: MUTED }}>Ecosistema de marca UEB</span>
            </span>
          </div>

          {/* 1:25 — marco de gobernanza */}
          <Link
            href={governance.href}
            data-v="gov"
            className="absolute rounded-2xl border-2 border-dashed"
            style={{ left: "16%", right: "16%", bottom: `${PYRAMID_BOTTOM - 2.5}%`, top: "21%", borderColor: c("Grey", 8) }}
          >
            <span className="absolute -top-[0.9em] left-[1.2em] bg-white px-[0.5em] font-semibold" style={{ color: MUTED }}>
              Gobernanza · transversal
            </span>
          </Link>

          {/* 0:28 → 1:25 — pirámide */}
          {pyramid.map((layer, i) => {
            const s = blockStyle[i];
            const flex = layer.flexibility as keyof typeof semaforo;
            return (
              <Link
                key={layer.id}
                href={layer.href}
                data-v={`b${i}`}
                className="absolute flex items-center justify-between gap-[1em] rounded-xl px-[1.2em] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--focus-ring)]"
                style={{
                  left: `${(100 - s.width) / 2}%`,
                  width: `${s.width}%`,
                  height: `${BLOCK_H}%`,
                  bottom: `${blockBottom(i)}%`,
                  background: s.bg,
                  color: s.fg,
                }}
              >
                <span className="shrink-0 text-[1.6cqw] font-semibold">
                  {layer.level} · {layer.name}
                </span>
                <span className="flex min-w-0 items-center gap-[0.5em]">
                  <BlockDetail index={i} />
                  {i === 3 && (
                    <span data-v="soon"><Chip style={{ color: MUTED }}>Próximamente</Chip></span>
                  )}
                </span>
                <span data-v={`tag${i}`} className="absolute -top-[0.9em] right-[1em]">
                  <Chip style={{ boxShadow: "0 1px 3px rgb(0 0 0 / 0.2)" }}>
                    <span className="size-[0.8em] rounded-full" style={{ background: semaforo[flex] }} />
                    {flexibilityLabel[layer.flexibility]}
                  </Chip>
                </span>
              </Link>
            );
          })}

          {/* 1:30 — semáforo */}
          <div className="absolute right-[2.5%] top-[30%] flex flex-col gap-[1cqw]">
            {(["exploratorio", "adaptable", "innegociable"] as const).map((f) => (
              <span key={f} data-v="light" className="flex items-center gap-[0.6em] font-medium">
                <span className="size-[1.8cqw] rounded-full" style={{ background: semaforo[f] }} />
                {flexibilityLabel[f]}
              </span>
            ))}
          </div>

          {/* 1:37 — perfiles */}
          {profiles.map((p, i) => (
            <span
              key={p.who}
              data-v={`p${i}`}
              className="absolute flex w-[14%] flex-col rounded-xl border bg-white px-[0.8em] py-[0.6em] shadow-sm"
              style={{ [p.side]: "1.5%", bottom: `${p.y}%`, borderColor: c("Grey", 6) } as React.CSSProperties}
            >
              <span className="font-semibold leading-tight">{p.who}</span>
              <span style={{ color: c("Orange", 11) }}>→ {p.to}</span>
            </span>
          ))}

          {/* 1:50 — cierre */}
          <div data-v="end" className="absolute inset-0 flex flex-col items-center justify-center gap-[2cqw] bg-white">
            <span data-v="end-item" className="text-[4cqw] font-semibold tracking-tight">Polen</span>
            <span data-v="end-item" className="text-[2cqw]" style={{ color: MUTED }}>
              Una sola fuente de marca para toda la comunidad
            </span>
            <span data-v="end-item" className="flex flex-col items-center">
              <Image src="/identidad/logo-horizontal-2-lineas.png" alt="" width={590} height={304} className="h-[9cqw] w-auto" />
              <span className="text-[1.1cqw]" style={{ color: MUTED }}>Vigilada Mineducación</span>
            </span>
          </div>

          {/* Subtítulos */}
          {caption && (
            <p
              aria-hidden
              className="absolute inset-x-[5%] bottom-[2.5%] mx-auto w-fit rounded-md px-[0.9em] py-[0.4em] text-center text-[max(1.6cqw,11px)] leading-snug text-white"
              style={{ background: "rgb(0 0 0 / 0.78)" }}
            >
              {caption}
            </p>
          )}
        </div>

        {/* Póster: botón grande de reproducción */}
        {!started && (
          <button
            type="button"
            onClick={play}
            className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors hover:bg-black/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[var(--focus-ring)]"
            aria-label="Reproducir el video «Polen, un sistema por capas» (1 minuto y medio, con narración y subtítulos)"
          >
            <span className="flex items-center gap-3 rounded-full bg-white px-6 py-3 text-md font-semibold shadow-lg" style={{ color: INK }}>
              <svg viewBox="0 0 16 16" className="size-4" aria-hidden fill="currentColor">
                <path d="M4 2.5v11l9-5.5z" />
              </svg>
              Ver el sistema en 90 segundos
            </span>
          </button>
        )}
      </div>

      {/* Controles */}
      <div className="flex items-center gap-3 text-sm text-fg-muted">
        <button
          type="button"
          onClick={playing ? pause : play}
          className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-primary-fg transition-colors hover:bg-primary-hover"
          aria-label={playing ? "Pausar" : "Reproducir"}
        >
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden fill="currentColor">
            {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4.5 2.5v11l9-5.5z" />}
          </svg>
        </button>
        <input
          type="range"
          min={0}
          max={DURATION}
          step={0.5}
          value={started ? time : 0}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Posición del video"
          aria-valuetext={`${fmt(started ? time : 0)} de ${fmt(DURATION)}`}
          className="h-1 flex-1 cursor-pointer accent-[var(--color-primary)]"
        />
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={!sound}
          aria-label={sound ? "Silenciar la narración" : "Activar la narración"}
          className="inline-flex size-9 items-center justify-center rounded-full border border-border text-fg transition-colors hover:border-border-hover"
        >
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2.5 6v4h2.5l3.5 3V3L5 6z" fill="currentColor" />
            {sound ? <path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.8a6 6 0 0 1 0 8.4" /> : <path d="m11 6 4 4m0-4-4 4" />}
          </svg>
        </button>
        <span className="w-20 text-right font-mono text-xs tabular-nums">
          {fmt(started ? time : 0)} / {fmt(DURATION)}
        </span>
      </div>

      <details className="text-sm text-fg-muted">
        <summary className="cursor-pointer font-medium text-fg">Transcripción</summary>
        <ol className="mt-3 flex flex-col gap-2">
          {captions.map((cap) => (
            <li key={cap.start} className="flex gap-3">
              <button
                type="button"
                onClick={() => seek(cap.start)}
                className="shrink-0 font-mono text-xs text-primary-accent underline-offset-4 hover:underline"
                aria-label={`Ir a ${fmt(cap.start)}`}
              >
                {fmt(cap.start)}
              </button>
              <span>{cap.text}</span>
            </li>
          ))}
        </ol>
      </details>
    </figure>
  );
}
