import { Globe, LayoutGrid, Menu } from "@/registry/ds/icons";
import { ToggleGroup, ToggleItem } from "@/registry/ds/toggle-group";
import { block, define, jsx } from "./types";

const items = [
  { value: "lista", label: "Lista", icon: <Menu />, iconName: "Menu" },
  { value: "grilla", label: "Grilla", icon: <LayoutGrid />, iconName: "LayoutGrid" },
  { value: "mapa", label: "Mapa", icon: <Globe />, iconName: "Globe" },
];

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md"], default: "md" },
    radius: { type: "select", options: ["full", "semi"], default: "semi" },
    content: { type: "select", options: ["texto", "iconos", "ambos"], default: "texto", label: "Contenido" },
    multiple: { type: "boolean", default: false, label: "Selección múltiple" },
    disabled: { type: "boolean", default: false, label: "Uno deshabilitado" },
  },
  render: (v) => (
    <ToggleGroup key={String(v.multiple)} aria-label="Vista" size={v.size as never} radius={v.radius as never} multiple={v.multiple} defaultValue={["lista"]}>
      {items.map((it, i) => (
        <ToggleItem key={it.value} value={it.value} icon={v.content !== "texto" ? it.icon : undefined} aria-label={v.content === "iconos" ? it.label : undefined} disabled={v.disabled && i === 2}>
          {v.content === "iconos" ? undefined : it.label}
        </ToggleItem>
      ))}
    </ToggleGroup>
  ),
  snippet: (v) =>
    block(
      "ToggleGroup",
      { "aria-label": "Vista", size: v.size, radius: v.radius, multiple: v.multiple, defaultValue: '{["lista"]}' },
      { size: "md", radius: "semi" },
      items.map((it, i) =>
        jsx(
          "ToggleItem",
          { value: it.value, icon: v.content !== "texto" ? `{<${it.iconName} />}` : undefined, "aria-label": v.content === "iconos" ? it.label : undefined, disabled: v.disabled && i === 2 },
          {},
          v.content === "iconos" ? undefined : it.label,
        ),
      ),
    ),
});
