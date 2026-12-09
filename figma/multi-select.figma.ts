// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1319-2823
// source=registry/ds/select.tsx
// component=Select
import figma from "figma";

const instance = figma.selectedInstance;

// Multi-select no es un componente aparte en código: es <Select multiple>
const label = instance.getString("Label");
const value = instance.getString("Value");
const hint = instance.getString("Hint");
const showLabel = instance.getBoolean("Show label");
const showHint = instance.getBoolean("Show hint");
const required = instance.getBoolean("Required");
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const state = instance.getEnum("State", { Default: "default", Focused: "default", Filled: "filled", Disabled: "disabled", Error: "error", Open: "default" });

export default {
  example: figma.code`<Select multiple options={options}${showLabel ? ` label="${label}"` : ` aria-label="${label}"`}${state === "filled" ? ` defaultValue={["…"]}` : ` placeholder="${value}"`}${showHint && state !== "error" ? ` hint="${hint}"` : ""}${state === "error" ? ` error="${hint}"` : ""}${required ? " required" : ""}${state === "disabled" ? " disabled" : ""}${size !== "md" ? ` size="${size}"` : ""} />`,
  imports: ['import { Select } from "@/components/ds/select"', "// options: { label, value }[]"],
  id: "multi-select",
  metadata: { nestable: true },
};
