import { describe, expect, it } from "vitest";
import { validateTemplates } from "../scripts/check-figma-templates";

/**
 * Los templates de Code Connect (figma/*.figma.ts) se validan contra el snapshot real de
 * los sets de Figma (figma/components.json): props existentes, tipos correctos, variantes
 * mapeadas completas, y un snippet sin valores sin resolver para cada combinación.
 * La compilación de los snippets contra registry/ds corre aparte: `npm run figma:check`.
 */
describe("Code Connect", () => {
  it("cada template mapea las propiedades reales de Figma y genera snippets válidos", () => {
    const report = validateTemplates();
    expect(report.problems.map((p) => `${p.file}: ${p.message}`)).toEqual([]);
    expect(report.templates).toBeGreaterThanOrEqual(68);
    expect(report.runs).toBeGreaterThan(1000);
  });
});
