import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Generado por fumadocs-mdx (postinstall)
    ".source/**",
    // Fixture generada por scripts/check-figma-templates.ts
    "figma/.check/**",
  ]),
  // Los templates de Code Connect siguen el formato de Figma: `export default { example, id, … }`
  { files: ["figma/**/*.figma.ts"], rules: { "import/no-anonymous-default-export": "off" } },
]);

export default eslintConfig;
