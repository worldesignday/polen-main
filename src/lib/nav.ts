import { isValidElement, type ReactNode } from "react";
import { source } from "./source";

/** Los títulos del TOC llegan como ReactNode (pueden traer <code>) — los aplanamos a texto */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

export interface NavItem {
  title: string;
  description?: string;
  url: string;
  section: string;
  /** Secciones (h2/h3) de la página — el ⌘K las busca y salta directo al ancla */
  headings: { title: string; url: string }[];
}

/** Capas de la arquitectura (primer segmento de la URL) */
const layerLabels: Record<string, string> = {
  identidad: "Identidad",
  especialidades: "Especialidades",
  criterios: "Criterios",
  ia: "IA asistida",
  recursos: "Recursos",
  gobernanza: "Gobernanza",
};

/** Subsecciones de Especialidades / Digital (tercer segmento) */
const digitalLabels: Record<string, string> = {
  empezar: "Digital · Empezar",
  fundamentos: "Digital · Fundamentos",
  componentes: "Digital · Componentes",
  motion: "Digital · Motion",
};

function sectionOf(slugs: string[]): string {
  const [layer, specialty, sub] = slugs;
  if (layer === "especialidades" && specialty === "digital") {
    return digitalLabels[sub] ?? "Digital / UX";
  }
  return layerLabels[layer] ?? "General";
}

/** Índice plano de todas las páginas — alimenta el ⌘K y la nav mobile. */
export function getNavItems(): NavItem[] {
  return source.getPages().map((page) => ({
    title: page.data.title,
    description: page.data.description,
    url: page.url,
    section: sectionOf(page.slugs),
    headings: page.data.toc
      .map((item) => ({ title: textOf(item.title), url: page.url + item.url }))
      .filter((heading) => heading.title),
  }));
}
