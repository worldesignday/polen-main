import Image from "next/image";
import type { ReactNode } from "react";
import { examples } from "@/registry/index";

export function DoDont({ children }: { children: ReactNode }) {
  return <div className="mt-4 grid gap-4 sm:grid-cols-2">{children}</div>;
}

/**
 * Un panel muestra un ejemplo vivo del registry (`example`) o una imagen (`image`),
 * por ejemplo un uso correcto o indebido del logotipo.
 */
interface PanelProps {
  example?: string;
  image?: string;
  alt?: string;
  children: ReactNode;
}

function Preview({ example, image, alt }: Omit<PanelProps, "children">) {
  if (image) {
    return <Image src={image} alt={alt ?? ""} width={800} height={500} className="h-auto max-h-56 w-auto" />;
  }
  if (!example) throw new Error("Do/Dont necesita `example` o `image`");
  const entry = examples[example];
  if (!entry) throw new Error(`Ejemplo "${example}" no existe en el registry`);
  const Demo = entry.component;
  return <Demo />;
}

function Panel({ kind, children, ...preview }: PanelProps & { kind: "do" | "dont" }) {
  const isDo = kind === "do";

  return (
    <figure className="overflow-hidden rounded-lg border border-border">
      <div className={`flex min-h-40 items-center justify-center p-6 ${preview.image ? "bg-white" : "bg-bg-subtle"}`}>
        <Preview {...preview} />
      </div>
      <figcaption className={`border-t-2 p-4 ${isDo ? "border-success" : "border-danger"}`}>
        <span
          className={`flex items-center gap-1.5 text-sm font-semibold ${
            isDo ? "text-success-text" : "text-danger-text"
          }`}
        >
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            {isDo ? <path d="m3.5 8.5 3 3 6-7" /> : <path d="m4 4 8 8m0-8-8 8" />}
          </svg>
          {isDo ? "Sí" : "No"}
        </span>
        <div className="mt-1 text-sm leading-6 text-fg-muted [&>p]:mt-0">{children}</div>
      </figcaption>
    </figure>
  );
}

export const Do = (props: PanelProps) => <Panel kind="do" {...props} />;
export const Dont = (props: PanelProps) => <Panel kind="dont" {...props} />;
