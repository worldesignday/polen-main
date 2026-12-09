// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1602-1757
// source=registry/ds/switch.tsx
// component=Switch
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const checked = instance.getEnum("Checked", { Off: false, On: true });
const disabled = instance.getEnum("State", { Default: false, Hover: false, Focus: false, Disabled: true });

export default {
  example: figma.code`<Switch${size !== "md" ? ` size="${size}"` : ""}${checked ? " defaultChecked" : ""}${disabled ? " disabled" : ""} label="…" />`,
  imports: ['import { Switch } from "@/components/ds/switch"'],
  id: "switch",
  metadata: { nestable: true },
};
