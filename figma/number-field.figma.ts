// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1633-1921
// source=registry/ds/number-field.tsx
// component=NumberField
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const valueText = instance.getString("Value");
const hint = instance.getString("Hint");
const showLabel = instance.getBoolean("Show label");
const showHint = instance.getBoolean("Show hint");
const required = instance.getBoolean("Required");
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const state = instance.getEnum("State", { Default: "default", Focus: "default", Error: "error", Disabled: "disabled" });

const parsed = parseFloat(valueText.replace(",", "."));
const value = Number.isNaN(parsed) ? undefined : parsed;

export default {
  example: figma.code`<NumberField${showLabel ? ` label="${label}"` : ` aria-label="${label}"`}${value !== undefined ? ` defaultValue={${value}}` : ""}${showHint && state !== "error" ? ` hint="${hint}"` : ""}${state === "error" ? ` error="${hint}"` : ""}${required ? " required" : ""}${state === "disabled" ? " disabled" : ""}${size !== "md" ? ` size="${size}"` : ""} />`,
  imports: ['import { NumberField } from "@/components/ds/number-field"'],
  id: "number-field",
  metadata: { nestable: true },
};
