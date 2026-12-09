/**
 * Regenera figma/components.json. NO corre en Node: es un script de la Plugin API de
 * Figma. Pegalo en la consola del plugin "Scripter" (o en use_figma del MCP de Figma)
 * con 🌻 FDS Components abierto, y guardá el JSON que devuelve en figma/components.json.
 *
 * Lista todo COMPONENT_SET / COMPONENT de nivel superior (menos las páginas 🗄 Archivo y
 * los sets privados con "_") con sus propiedades en el formato compacto que lee
 * scripts/check-figma-templates.ts: "Nombre:TIPO" o "Nombre:VARIANT=a|b|c".
 */
const SKIP_PAGES = /^🗄/;
const components = {};
for (const page of figma.root.children) {
  if (SKIP_PAGES.test(page.name)) continue;
  await page.loadAsync();
  for (const n of page.findAllWithCriteria({ types: ["COMPONENT_SET", "COMPONENT"] })) {
    if (n.type === "COMPONENT" && n.parent && n.parent.type === "COMPONENT_SET") continue;
    if (n.name.startsWith("_")) continue;
    let props = [];
    try {
      props = Object.entries(n.componentPropertyDefinitions).map(([k, d]) => `${k.replace(/#.*$/, "")}:${d.type}${d.variantOptions ? "=" + d.variantOptions.join("|") : ""}`);
    } catch {
      // Un set con propiedades en conflicto lanza; queda sin props y hay que repararlo en Figma
    }
    components[n.id] = { name: n.name, page: page.name, key: n.key, props };
  }
}
return { file: figma.fileKey, name: figma.root.name, scanned: new Date().toISOString().slice(0, 10), components };
