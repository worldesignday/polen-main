/**
 * URL pública del sitio, sin barra final. Alimenta los comandos de instalación
 * (`<Install>`) y las URLs internas del registry (`registryDependencies`).
 *
 * Orden: NEXT_PUBLIC_SITE_URL (manual) → dominio de producción que expone
 * Vercel en el build (VERCEL_PROJECT_PRODUCTION_URL, sin protocolo) →
 * placeholder para desarrollo local.
 */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "https://polen.example")).replace(/\/+$/, "");
