// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1224-1936
// source=registry/ds/input.tsx
// component=Textarea
// figma-ignore: Help icon (el ícono de ayuda del label no existe en código)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const text = instance.getString("Text");
const hint = instance.getString("Hint");
const showLabel = instance.getBoolean("Show label");
const showHint = instance.getBoolean("Show hint");
const required = instance.getBoolean("Required");
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
// Focused es automático; Filled escribe el valor; Error muestra el hint como mensaje de error
const state = instance.getEnum("State", { Default: "default", Focused: "default", Filled: "filled", Disabled: "disabled", Error: "error", "Error focused": "error" });

export default {
  example: figma.code`<Textarea${showLabel ? ` label="${label}"` : ` aria-label="${label}"`}${state === "filled" ? ` defaultValue="${text}"` : ` placeholder="${text}"`}${showHint && state !== "error" ? ` hint="${hint}"` : ""}${state === "error" ? ` error="${hint}"` : ""}${required ? " required" : ""}${state === "disabled" ? " disabled" : ""}${size !== "md" ? ` size="${size}"` : ""} />`,
  imports: ['import { Textarea } from "@/components/ds/input"'],
  id: "textarea",
  metadata: { nestable: true },
};
