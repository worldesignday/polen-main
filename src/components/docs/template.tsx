import { readFileSync } from "node:fs";
import { join } from "node:path";
import { examples } from "@/registry/index";
import { templateTitles } from "@/lib/templates";
import { CodeBlock } from "./code-block";
import { ExampleTabs } from "./example-tabs";
import { TemplateFrame } from "./template-frame";

/**
 * Template de página: preview en iframe (la ruta /templates/<name> renderiza el
 * mismo archivo del registry) + código fuente completo. Como Example, pero a
 * pantalla completa y con anchos de dispositivo.
 */
export function Template({ name, height = 720 }: { name: string; height?: number }) {
  const entry = examples[`templates/${name}`];
  if (!entry) throw new Error(`Template "${name}" no existe en registry/examples/templates`);
  const source = readFileSync(join(process.cwd(), entry.file), "utf8");
  return (
    <ExampleTabs
      preview={<TemplateFrame src={`/templates/${name}`} title={`Vista previa del template ${templateTitles[name] ?? name}`} height={height} />}
      code={<CodeBlock code={source} />}
    />
  );
}
