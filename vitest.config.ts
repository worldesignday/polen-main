import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Mismos alias que tsconfig.json — el orden importa: los específicos antes que "@/"
    alias: [
      { find: /^@\/tokens$/, replacement: `${root}tokens` },
      { find: /^@\/registry\//, replacement: `${root}registry/` },
      { find: /^@\//, replacement: `${root}src/` },
    ],
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.{ts,tsx}"],
    css: false,
  },
});
