// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1298-2161
// source=registry/ds/checkbox.tsx
// component=Checkbox
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const checked = instance.getEnum("Checked", { Unchecked: "", Checked: " defaultChecked", Indeterminate: " indeterminate" });
const disabled = instance.getEnum("State", { Default: false, Hover: false, Focus: false, Pressed: false, Disabled: true });

// El texto vive en la instancia anidada "Content" (.Item content)
const content = instance.findInstance("Content");
const label = content && content.type === "INSTANCE" ? content.getString("Label") : "…";
const supporting = content && content.type === "INSTANCE" && content.getBoolean("Show supporting") ? content.getString("Supporting") : "";

export default {
  example: figma.code`<Checkbox${size !== "md" ? ` size="${size}"` : ""}${checked}${disabled ? " disabled" : ""} label="${label}"${supporting ? ` supporting="${supporting}"` : ""} />`,
  imports: ['import { Checkbox } from "@/components/ds/checkbox"'],
  id: "checkbox-item",
  metadata: { nestable: true },
};
