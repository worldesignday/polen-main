/**
 * Mapa de rutas de la arquitectura anterior (/docs/…) a la arquitectura por capas.
 * Lo usan next.config.mjs (redirecciones 301) y scripts/rewrite-links.mjs.
 * Orden: de lo más específico a lo más general.
 */
export const legacyRoutes = [
  ["/docs/getting-started/designers", "/especialidades/digital/empezar/disenadores"],
  ["/docs/getting-started/developers", "/especialidades/digital/empezar/desarrolladores"],
  ["/docs/getting-started/status", "/gobernanza/estado"],
  ["/docs/getting-started", "/especialidades/digital/empezar/disenadores"],
  ["/docs/foundations", "/especialidades/digital/fundamentos"],
  ["/docs/components", "/especialidades/digital/componentes"],
  ["/docs/motion", "/especialidades/digital/motion"],
  ["/docs/templates", "/recursos/pantallas-web"],
  ["/docs/guides/patterns", "/especialidades/digital/patrones"],
  ["/docs/guides/code-connect", "/especialidades/digital/code-connect"],
  ["/docs/guides/content", "/especialidades/editorial"],
  ["/docs/guides/contributing", "/gobernanza/contribuir"],
  ["/docs/guides/changelog", "/gobernanza/novedades"],
  ["/docs/guides", "/gobernanza"],
  ["/docs", "/especialidades/digital"],
];

/**
 * Carpetas sin página índice: su URL lleva a la primera página de la sección.
 * Temporales (307) para poder agregarles un índice más adelante.
 */
export const folderRoots = [
  ["/especialidades/digital/empezar", "/especialidades/digital/empezar/disenadores"],
  ["/especialidades/digital/fundamentos", "/especialidades/digital/fundamentos/color"],
  ["/especialidades/digital/componentes", "/especialidades/digital/componentes/button"],
  ["/especialidades/digital/motion", "/especialidades/digital/motion/easing"],
];

/** Redirecciones para next.config.mjs */
export function legacyRedirects() {
  return [
    ...legacyRoutes.flatMap(([from, to]) => [
      { source: from, destination: to, permanent: true },
      { source: `${from}/:path*`, destination: `${to}/:path*`, permanent: true },
    ]),
    ...folderRoots.map(([from, to]) => ({ source: from, destination: to, permanent: false })),
  ];
}
