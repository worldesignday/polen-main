// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1235-2178
// source=registry/ds/input-code.tsx
// component=InputCode
// figma-ignore: Help icon (el ícono de ayuda del label no existe en código)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const hint = instance.getString("Hint");
const showLabel = instance.getBoolean("Show label");
const showHint = instance.getBoolean("Show hint");
const required = instance.getBoolean("Required");
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const length = instance.getEnum("Digits", { "4": 4, "6": 6 });
// Focused es automático; Error muestra el hint como mensaje de error
const error = instance.getEnum("State", { Default: false, Focused: false, Error: true });

export default {
  example: figma.code`<InputCode${length !== 6 ? ` length={${length}}` : ""}${showLabel ? ` label="${label}"` : ""}${showHint && !error ? ` hint="${hint}"` : ""}${error ? ` error="${hint}"` : ""}${required ? " required" : ""}${size !== "md" ? ` size="${size}"` : ""} />`,
  imports: ['import { InputCode } from "@/components/ds/input-code"'],
  id: "input-code",
  metadata: { nestable: true },
};
