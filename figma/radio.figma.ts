// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1293-1810
// source=registry/ds/radio.tsx
// component=Radio
import figma from "figma";

const instance = figma.selectedInstance;

// Es el control solo (sin texto); cuál está marcado lo decide el RadioGroup
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const checked = instance.getEnum("Checked", { Unchecked: false, Checked: true });
const disabled = instance.getEnum("State", { Default: false, Hover: false, Focus: false, Pressed: false, Disabled: true });

export default {
  example: figma.code`<Radio value="opcion"${size !== "md" ? ` size="${size}"` : ""}${disabled ? " disabled" : ""} aria-label="Opción" />${checked ? `
// marcada: <RadioGroup defaultValue="opcion">` : ""}`,
  imports: ['import { Radio } from "@/components/ds/radio"'],
  id: "radio",
  metadata: { nestable: true },
};
