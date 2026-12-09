// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1604-1718
// source=registry/ds/divider.tsx
// component=Divider
import figma from "figma";

const instance = figma.selectedInstance;

const showLabel = instance.getBoolean("Show label");
const label = instance.getString("Label");
const orientation = instance.getEnum("Orientation", { Horizontal: "horizontal", Vertical: "vertical" });
const variant = instance.getEnum("Style", { Default: "default", Subtle: "subtle" });

const props = figma.code`${orientation !== "horizontal" ? ` orientation="${orientation}"` : ""}${variant !== "default" ? ` variant="${variant}"` : ""}`;

export default {
  example: showLabel ? figma.code`<Divider${props}>${label}</Divider>` : figma.code`<Divider${props} />`,
  imports: ['import { Divider } from "@/components/ds/divider"'],
  id: "divider",
  metadata: { nestable: true },
};
