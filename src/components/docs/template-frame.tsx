"use client";

import { useEffect, useRef, useState } from "react";

const devices = [
  { id: "desktop", label: "Escritorio", width: 1280 },
  { id: "tablet", label: "Tablet", width: 768 },
  { id: "mobile", label: "Móvil", width: 390 },
] as const;

/**
 * Marco del template: un iframe con la página real (/templates/<name>), así
 * los breakpoints responden al ancho del iframe y no al de la doc. Cada
 * dispositivo tiene un ancho fijo; si no entra en la columna, el iframe se
 * escala para que se vea entero (sigue siendo interactivo).
 */
export function TemplateFrame({ src, title, height }: { src: string; title: string; height: number }) {
  const [device, setDevice] = useState<(typeof devices)[number]["id"]>("desktop");
  const [available, setAvailable] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => setAvailable(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const width = devices.find((d) => d.id === device)!.width;
  const scale = available ? Math.min(1, available / width) : 1;

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-bg-subtle px-3 py-2">
        <div role="group" aria-label="Ancho de la vista previa" className="flex gap-1 rounded-md border border-border bg-bg p-1">
          {devices.map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={device === d.id}
              onClick={() => setDevice(d.id)}
              className={`rounded-sm px-2 py-1 text-xs font-medium transition-colors ${device === d.id ? "bg-primary-subtle text-primary-text" : "text-fg-muted hover:text-fg"}`}
            >
              {d.label} <span className="text-fg-subtle">{d.width}</span>
            </button>
          ))}
        </div>
        <a href={src} target="_blank" rel="noreferrer" className="text-xs font-medium text-fg-muted underline-offset-4 hover:text-fg hover:underline">
          Abrir en una pestaña nueva ↗
        </a>
      </div>
      <div ref={box} className="bg-surface [background-image:radial-gradient(var(--border)_1px,transparent_0)] [background-size:20px_20px]">
        <div className="mx-auto overflow-hidden" style={{ width: Math.round(width * scale), height: Math.round(height * scale) }}>
          <iframe
            src={src}
            title={title}
            width={width}
            height={height}
            style={{ width, height, transform: `scale(${scale})`, transformOrigin: "top left" }}
            className="block border-0 bg-bg"
          />
        </div>
      </div>
    </div>
  );
}
