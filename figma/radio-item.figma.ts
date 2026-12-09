// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1299-2124
// source=registry/ds/radio.tsx
// component=Radio
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const checked = instance.getEnum("Checked", { Unchecked: false, Checked: true });
const disabled = instance.getEnum("State", { Default: false, Hover: false, Focus: false, Pressed: false, Disabled: true });

// El texto vive en la instancia anidada "Content" (.Item content)
const content = instance.findInstance("Content");
const label = content && content.type === "INSTANCE" ? content.getString("Label") : "…";
const supporting = content && content.type === "INSTANCE" && content.getBoolean("Show supporting") ? content.getString("Supporting") : "";

export default {
  example: figma.code`<Radio value="opcion"${size !== "md" ? ` size="${size}"` : ""}${disabled ? " disabled" : ""} label="${label}"${supporting ? ` supporting="${supporting}"` : ""} />${checked ? `
// marcada: <RadioGroup defaultValue="opcion">` : ""}`,
  imports: ['import { Radio } from "@/components/ds/radio"'],
  id: "radio-item",
  metadata: { nestable: true },
};
