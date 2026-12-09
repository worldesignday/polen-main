// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1192-2446
// source=registry/ds/badge.tsx
// component=BadgeGroup
// figma-ignore: Icon left, Icon left swap (en código el grupo solo tiene iconRight), State (Hover es automático)
import figma from "figma";

const instance = figma.selectedInstance;

const message = instance.getString("Message");
const position = instance.getEnum("Position", { "Badge left": "left", "Badge right": "right" });
const size = instance.getEnum("Size", { sm: "sm", md: "md" });
const variant = instance.getEnum("Style", { Tonal: "tonal", Stroke: "stroke" });
const radius = instance.getEnum("Radius", { Full: "full", Semi: "semi" });
const showRight = instance.getBoolean("Icon right");

const rightSwap = instance.getInstanceSwap("Icon right swap");
const right = rightSwap && rightSwap.type === "INSTANCE" ? rightSwap.executeTemplate().example : undefined;

// El badge anidado se resuelve con su propio template
const badgeInstance = instance.findInstance("Badge");
const badge = badgeInstance && badgeInstance.type === "INSTANCE" ? badgeInstance.executeTemplate().example : undefined;

export default {
  example: figma.code`<BadgeGroup ${badge ? figma.code`badge={${badge}}` : 'badge="…"'}${variant !== "tonal" ? ` variant="${variant}"` : ""}${size !== "md" ? ` size="${size}"` : ""}${radius !== "full" ? ` radius="${radius}"` : ""}${position === "right" ? ' position="right"' : ""}${showRight && right ? figma.code` iconRight={${right}}` : ""}>
  ${message}
</BadgeGroup>`,
  imports: ['import { BadgeGroup } from "@/components/ds/badge"'],
  id: "badge-group",
  metadata: { nestable: false },
};
