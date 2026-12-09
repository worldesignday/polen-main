import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { examples } from "@/registry/index";
import { a11yViolations } from "./axe";

/**
 * Cada ejemplo del registry se renderiza y pasa por axe. Si un componente
 * nuevo rompe la accesibilidad, falla acá antes de llegar a la doc.
 * Motion queda afuera: ScrollTrigger necesita layout real.
 */
const entries = Object.entries(examples).filter(([name]) => !name.startsWith("motion/"));

describe("accesibilidad de los ejemplos", () => {
  it.each(entries)("%s no tiene violaciones de axe", async (_name, { component: Example }) => {
    const { container } = render(<Example />);
    expect(await a11yViolations(container)).toEqual([]);
  });
});
