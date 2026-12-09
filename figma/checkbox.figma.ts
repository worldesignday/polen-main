// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1292-10380
// source=registry/ds/checkbox.tsx
// component=Checkbox
import figma from "figma";

const instance = figma.selectedInstance;

// Es el control solo (sin texto): en código va con aria-label o dentro de un Checkbox item
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const checked = instance.getEnum("Checked", { Unchecked: "", Checked: " defaultChecked", Indeterminate: " indeterminate" });
const disabled = instance.getEnum("State", { Default: false, Hover: false, Focus: false, Pressed: false, Disabled: true });

export default {
  example: figma.code`<Checkbox${size !== "md" ? ` size="${size}"` : ""}${checked}${disabled ? " disabled" : ""} aria-label="Opción" />`,
  imports: ['import { Checkbox } from "@/components/ds/checkbox"'],
  id: "checkbox",
  metadata: { nestable: true },
};
