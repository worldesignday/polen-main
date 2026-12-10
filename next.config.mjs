import { createMDX } from "fumadocs-mdx/next";
import { legacyRedirects } from "./redirects.mjs";

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  turbopack: {
    root: import.meta.dirname,
  },
  /** La arquitectura anterior vivía bajo /docs: cada ruta vieja redirige (301) a su capa nueva. */
  async redirects() {
    return legacyRedirects();
  },
};

const withMDX = createMDX();

export default withMDX(config);
