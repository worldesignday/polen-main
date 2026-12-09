import type { ReactNode } from "react";

/**
 * Definición de un playground: los controles, cómo renderizar el componente
 * con los valores elegidos y cómo escribir el snippet. Preview y snippet salen
 * del MISMO objeto de valores, así no pueden divergir.
 */
export type Control =
  | { type: "select"; options: readonly string[]; default: string; label?: string }
  | { type: "boolean"; default: boolean; label?: string }
  | { type: "text"; default: string; label?: string };

export type Values<C extends Record<string, Control>> = {
  [K in keyof C]: C[K] extends { type: "boolean" } ? boolean : string;
};

export interface PlaygroundDef<C extends Record<string, Control> = Record<string, Control>> {
  controls: C;
  render: (values: Values<C>) => ReactNode;
  snippet: (values: Values<C>) => string;
}

export const define = <C extends Record<string, Control>>(def: PlaygroundDef<C>) => def as unknown as PlaygroundDef;

/** Arma `<Tag prop="x" flag>children</Tag>` omitiendo los valores por defecto. */
export function jsx(tag: string, props: Record<string, unknown>, defaults: Record<string, unknown> = {}, children?: string) {
  const attrs = Object.entries(props)
    .filter(([k, v]) => v !== undefined && v !== "" && v !== false && v !== defaults[k])
    .map(([k, v]) => (v === true ? k : typeof v === "string" && !v.startsWith("{") ? `${k}="${v}"` : `${k}=${v}`));
  const open = attrs.length ? `<${tag} ${attrs.join(" ")}` : `<${tag}`;
  return children ? `${open}>${children}</${tag}>` : `${open} />`;
}

/** Indenta cada línea con dos espacios: para anidar hijos en snippets multilínea. */
export function indent(code: string) {
  return code
    .split("\n")
    .map((l) => (l ? `  ${l}` : l))
    .join("\n");
}

/** Envuelve hijos multilínea: `<Tag …>\n  hijo\n</Tag>` */
export function block(tag: string, props: Record<string, unknown>, defaults: Record<string, unknown>, children: string[]) {
  return jsx(tag, props, defaults, `\n${indent(children.join("\n"))}\n`);
}
