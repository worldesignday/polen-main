import { defineConfig, defineDocs, frontmatterSchema } from "fumadocs-mdx/config";
import { z } from "zod";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: frontmatterSchema.extend({
      /** Estado del contenido — se muestra como badge en la página */
      status: z.enum(["draft", "beta", "stable"]).default("draft"),
      /** Link al componente o página en Figma — botón en la cabecera */
      figma: z.string().url().optional(),
      /** Ruta del fuente en el repo (registry/ds/…) — se muestra en la cabecera */
      source: z.string().optional(),
    }),
  },
});

export default defineConfig();
