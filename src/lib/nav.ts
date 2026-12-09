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

const sectionLabels: Record<string, string> = {
  "getting-started": "Empezar",
  guides: "Guías",
  foundations: "Fundamentos",
  components: "Componentes",
  templates: "Templates",
  motion: "Motion",
};

/** Índice plano de todas las páginas — alimenta el ⌘K y la nav mobile. */
export function getNavItems(): NavItem[] {
  return source.getPages().map((page) => ({
    title: page.data.title,
    description: page.data.description,
    url: page.url,
    section: sectionLabels[page.slugs[0]] ?? "General",
    headings: page.data.toc
      .map((item) => ({ title: textOf(item.title), url: page.url + item.url }))
      .filter((heading) => heading.title),
  }));
}
