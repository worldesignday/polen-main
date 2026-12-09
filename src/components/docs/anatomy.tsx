import { examples } from "@/registry/index";

export interface AnatomyPart {
  name: string;
  description: string;
  /** Posición del marcador sobre el preview, en % del panel */
  x: number;
  y: number;
  /** Hacia dónde sale la línea guía desde el elemento */
  side?: "top" | "bottom";
}

/**
 * Anatomía: el componente real con marcadores numerados + la leyenda.
 * El marcador se ubica con %, así sobrevive a cambios de ancho del panel.
 */
export function Anatomy({ name, parts }: { name: string; parts: AnatomyPart[] }) {
  const entry = examples[name];
  if (!entry) throw new Error(`Ejemplo "${name}" no existe en el registry`);
  const Demo = entry.component;

  return (
    <figure className="mt-4">
      <div className="relative flex min-h-56 items-center justify-center rounded-lg border border-border bg-bg-subtle p-10">
        <Demo />
        {parts.map((part, i) => {
          const top = (part.side ?? "top") === "top";
          return (
            <span
              key={part.name}
              aria-hidden
              className="pointer-events-none absolute flex -translate-x-1/2 flex-col items-center"
              style={{
                left: `${part.x}%`,
                ...(top ? { bottom: `${100 - part.y}%` } : { top: `${part.y}%` }),
                flexDirection: top ? "column" : "column-reverse",
              }}
            >
              <span className="flex size-5 items-center justify-center rounded-full bg-bg-inverse text-[11px] font-semibold text-fg-inverse">
                {i + 1}
              </span>
              <span className="h-6 w-px bg-border-strong" />
            </span>
          );
        })}
      </div>
      <ol className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {parts.map((part, i) => (
          <li key={part.name} className="flex gap-3 text-sm">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-bg-inverse text-[11px] font-semibold text-fg-inverse">
              {i + 1}
            </span>
            <span className="leading-6 text-fg-muted">
              <strong className="font-medium text-fg">{part.name}</strong> — {part.description}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
