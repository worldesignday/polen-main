// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1188-1854
// source=registry/ds/badge.tsx
// component=Badge
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const variant = instance.getEnum("Style", { Fill: "fill", Tonal: "tonal", Stroke: "stroke" });
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const radius = instance.getEnum("Radius", { Full: "full", Semi: "semi" });
const iconOnly = instance.getEnum("Type", { Default: false, "Icon only": true });
const showLeft = instance.getBoolean("Icon left");
const showRight = instance.getBoolean("Icon right");

const leftSwap = instance.getInstanceSwap("Icon left swap");
const left = leftSwap && leftSwap.type === "INSTANCE" ? leftSwap.executeTemplate().example : undefined;
const rightSwap = instance.getInstanceSwap("Icon right swap");
const right = rightSwap && rightSwap.type === "INSTANCE" ? rightSwap.executeTemplate().example : undefined;
const onlySwap = instance.getInstanceSwap("Icon");
const only = onlySwap && onlySwap.type === "INSTANCE" ? onlySwap.executeTemplate().example : undefined;

const base = figma.code`${variant !== "tonal" ? ` variant="${variant}"` : ""}${size !== "md" ? ` size="${size}"` : ""}${radius !== "full" ? ` radius="${radius}"` : ""}`;

export default {
  example: iconOnly
    ? figma.code`<Badge${base}${only ? figma.code` iconOnly={${only}}` : ""} aria-label="${label}" />`
    : figma.code`<Badge${base}${showLeft && left ? figma.code` iconLeft={${left}}` : ""}${showRight && right ? figma.code` iconRight={${right}}` : ""}>${label}</Badge>`,
  imports: ['import { Badge } from "@/components/ds/badge"'],
  id: "badge",
  metadata: { nestable: true },
};
