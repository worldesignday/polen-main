/**
 * Arquitectura por capas del ecosistema de identidad UEB.
 * Fuente única para el header, la home, el footer y los badges de cada página.
 */

export type LayerId = "identidad" | "especialidades" | "criterios" | "ia" | "recursos" | "gobernanza";

/** Semáforo de flexibilidad */
export type Flexibility = "innegociable" | "adaptable" | "exploratorio" | "transversal";

export interface Layer {
  id: LayerId;
  /** Número de capa (0 = transversal) */
  level: number;
  name: string;
  href: string;
  flexibility: Flexibility;
  /** Qué hay en la capa */
  summary: string;
  /** Resumen de visibilidad por nivel de acceso */
  access: string;
  /** La capa ya tiene contenido publicado */
  ready: boolean;
}

export const layers: Layer[] = [
  {
    id: "identidad",
    level: 1,
    name: "Identidad",
    href: "/identidad",
    flexibility: "innegociable",
    summary: "Logo, color, tipografía, tono y voz, sellos obligatorios.",
    access: "P resumen · U archivos",
    ready: true,
  },
  {
    id: "especialidades",
    level: 2,
    name: "Especialidades",
    href: "/especialidades",
    flexibility: "adaptable",
    summary: "Cómo se aplica la marca en gráfico, editorial, audiovisual, digital y voz.",
    access: "U resumen · A código y fuentes",
    ready: true,
  },
  {
    id: "criterios",
    level: 3,
    name: "Criterios",
    href: "/criterios",
    flexibility: "adaptable",
    summary: "Zona gris: matriz de tensión, árboles de decisión, casos y excepciones.",
    access: "U casos publicados · A completo",
    ready: false,
  },
  {
    id: "ia",
    level: 4,
    name: "IA",
    href: "/ia",
    flexibility: "exploratorio",
    summary: "Política de uso ético, asistente de marca y verificador de piezas.",
    access: "P política · U herramientas",
    ready: false,
  },
  {
    id: "recursos",
    level: 5,
    name: "Recursos",
    href: "/recursos",
    flexibility: "exploratorio",
    summary: "Plantillas, banners, piezas de eventos, co-branding y descargas.",
    access: "P kit · U plantillas · A editables",
    ready: true,
  },
  {
    id: "gobernanza",
    level: 0,
    name: "Gobernanza",
    href: "/gobernanza",
    flexibility: "transversal",
    summary: "Novedades, estado del sistema, roles y cómo contribuir.",
    access: "P · E · D",
    ready: true,
  },
];

export const flexibilityLabel: Record<Flexibility, string> = {
  innegociable: "Innegociable",
  adaptable: "Adaptable",
  exploratorio: "Exploratorio",
  transversal: "Transversal",
};

/** Colores del semáforo (roles semánticos de Polen) */
export const flexibilityClass: Record<Flexibility, string> = {
  innegociable: "bg-danger-subtle text-danger-text",
  adaptable: "bg-warning-subtle text-warning-text",
  exploratorio: "bg-success-subtle text-success-text",
  transversal: "bg-surface text-fg-muted",
};

export type AccessLevel = "P" | "U" | "A" | "E" | "D";

export const accessLabel: Record<AccessLevel, string> = {
  P: "P · Público",
  U: "U · Login UEB",
  A: "A · Gestor autorizado",
  E: "E · Editor CDC",
  D: "D · Dirección",
};

export function layerOf(slugs: string[]): Layer | undefined {
  return layers.find((l) => l.id === slugs[0]);
}
