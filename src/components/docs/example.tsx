import { readFileSync } from "node:fs";
import { join } from "node:path";
import { examples } from "@/registry/index";
import { CodeBlock } from "./code-block";
import { ExampleTabs } from "./example-tabs";

/**
 * Preview + código sincronizados por construcción: el componente que se
 * renderiza y el fuente que se muestra salen del MISMO archivo del registry.
 */
/** `bleed`: sin padding, el ejemplo ocupa todo el ancho del marco (Navbar, Sidebar, Footer) */
export function Example({ name, bleed }: { name: string; bleed?: boolean }) {
  const entry = examples[name];
  if (!entry) {
    throw new Error(`Ejemplo "${name}" no existe en el registry`);
  }

  const Demo = entry.component;
  const source = readFileSync(join(process.cwd(), entry.file), "utf8");

  return (
    <ExampleTabs
      preview={
        <div className={`flex min-h-44 items-center justify-center overflow-hidden rounded-lg border border-border bg-bg [background-image:radial-gradient(var(--border)_1px,transparent_0)] [background-size:20px_20px] ${bleed ? "p-0" : "p-8"}`}>
          <Demo />
        </div>
      }
      code={<CodeBlock code={source} />}
    />
  );
}
