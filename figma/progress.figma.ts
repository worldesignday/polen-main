// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1605-1776
// source=registry/ds/progress.tsx
// component=Progress
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const valueText = instance.getString("Value");
const showLabel = instance.getBoolean("Show label");
const showValue = instance.getBoolean("Show value");
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const color = instance.getEnum("Color", { primary: "primary", success: "success", warning: "warning", danger: "danger" });

// "50%" → 50; si el texto no es un número, se deja 50 como ejemplo
const parsed = parseInt(valueText, 10);
const value = Number.isNaN(parsed) ? 50 : parsed;

export default {
  example: figma.code`<Progress value={${value}}${showLabel ? ` label="${label}"` : ` aria-label="${label}"`}${showValue ? " showValue" : ""}${size !== "md" ? ` size="${size}"` : ""}${color !== "primary" ? ` color="${color}"` : ""} />`,
  imports: ['import { Progress } from "@/components/ds/progress"'],
  id: "progress",
  metadata: { nestable: true },
};
