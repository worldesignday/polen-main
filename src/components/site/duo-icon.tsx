import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Icono del set duocolor de Polen (public/icons/duocolor), incrustado en el
 * HTML para que herede `currentColor`. Solo para componentes de servidor:
 * lee el SVG en el build.
 */
export function DuoIcon({ name }: { name: string }) {
  const svg = readFileSync(path.join(process.cwd(), "public/icons/duocolor", `${name}.svg`), "utf8")
    .replace(/\s(width|height)="24"/g, "")
    .replace("<svg", '<svg aria-hidden="true" focusable="false"');
  return <span className="contents" dangerouslySetInnerHTML={{ __html: svg }} />;
}
