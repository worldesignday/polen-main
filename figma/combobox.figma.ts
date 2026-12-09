// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1631-2413
// source=registry/ds/combobox.tsx
// component=Combobox
// figma-ignore: Show clear (el botón de limpiar aparece solo cuando hay valor)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const value = instance.getString("Value");
const hint = instance.getString("Hint");
const showLabel = instance.getBoolean("Show label");
const showHint = instance.getBoolean("Show hint");
const required = instance.getBoolean("Required");
const multiple = instance.getEnum("Type", { Single: false, Multiple: true });
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
// Focus y Open son automáticos; Error muestra el hint como mensaje
const state = instance.getEnum("State", { Default: "default", Focus: "default", Open: "default", Error: "error", Disabled: "disabled" });

export default {
  example: figma.code`<Combobox${multiple ? " multiple" : ""} options={options}${showLabel ? ` label="${label}"` : ` aria-label="${label}"`} placeholder="${value}"${showHint && state !== "error" ? ` hint="${hint}"` : ""}${state === "error" ? ` error="${hint}"` : ""}${required ? " required" : ""}${state === "disabled" ? " disabled" : ""}${size !== "md" ? ` size="${size}"` : ""} />`,
  imports: ['import { Combobox } from "@/components/ds/combobox"', "// options: { label, value }[]"],
  id: "combobox",
  metadata: { nestable: true },
};
