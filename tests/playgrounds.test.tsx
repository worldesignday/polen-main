import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Playground } from "@/components/docs/playground";
import { playgrounds } from "@/registry/playgrounds/index";
import { a11yViolations } from "./axe";

/**
 * Cada playground se monta con sus valores por defecto (preview + controles +
 * snippet) y pasa por axe. Después, cada opción de cada control se renderiza
 * por separado: si una combinación rompe el render, falla acá y no en la doc.
 */
const entries = Object.entries(playgrounds);

describe("playgrounds", () => {
  it.each(entries)("%s se monta con los valores por defecto y pasa axe", async (name) => {
    const { container } = render(<Playground name={name} />);
    const snippet = container.querySelector("[data-playground-snippet]")?.textContent ?? "";
    expect(snippet.length).toBeGreaterThan(10);
    expect(await a11yViolations(container)).toEqual([]);
  });

  it.each(entries)("%s renderiza cada opción de cada control", (_name, def) => {
    const defaults = Object.fromEntries(Object.entries(def.controls).map(([k, c]) => [k, c.default]));
    for (const [key, control] of Object.entries(def.controls)) {
      const options = control.type === "select" ? control.options : control.type === "boolean" ? [true, false] : ["", "Texto de prueba"];
      for (const option of options) {
        const values = { ...defaults, [key]: option } as never;
        const { unmount } = render(<>{def.render(values)}</>);
        expect(def.snippet(values)).toBeTypeOf("string");
        unmount();
      }
    }
  });
});
