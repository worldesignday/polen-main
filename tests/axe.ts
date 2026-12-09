import axe from "axe-core";

/**
 * Corre axe sobre un contenedor y devuelve las violaciones legibles.
 * color-contrast se apaga: jsdom no calcula estilos reales (eso lo cubren
 * los probes de Playwright y la tabla de contraste de cada página).
 */
export async function a11yViolations(container: HTMLElement) {
  const { violations } = await axe.run(container, {
    rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
  });
  return violations.map((v) => `${v.id}: ${v.help}\n  ${v.nodes.map((n) => n.html).join("\n  ")}`);
}
