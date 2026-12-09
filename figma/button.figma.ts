// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1153-9239
// source=registry/ds/button.tsx
// component=Button
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const variant = instance.getEnum("Style", { Fill: "fill", Stroke: "stroke", Tonal: "tonal", Text: "text" });
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg", xl: "xl" });
const radius = instance.getEnum("Radius", { Full: "full", Semi: "semi" });
// "Icon only" es una prop aparte en código (iconOnly); los otros tres modos son iconMode
const iconMode = instance.getEnum("Icon", { Inside: "inside", "Inside pill": "pill", Outside: "outside", "Icon only": "only" });
// Hover, Focus y Pressed son automáticos en código; solo Disabled se escribe
const disabled = instance.getEnum("State", { Default: false, Hover: false, Focus: false, Pressed: false, Disabled: true });
const iconLeft = instance.getBoolean("Icon left");
const iconRight = instance.getBoolean("Icon right");

const swap = instance.getInstanceSwap("Icon swap");
const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;

const base = figma.code`${variant !== "fill" ? ` variant="${variant}"` : ""}${size !== "md" ? ` size="${size}"` : ""}${radius !== "full" ? ` radius="${radius}"` : ""}${disabled ? " disabled" : ""}`;

const iconOnly = iconMode === "only";
const withIcon = icon && (iconLeft || iconRight);
const icons = iconOnly
  ? figma.code`${icon ? figma.code` iconOnly={${icon}}` : ""} aria-label="${label}"`
  : figma.code`${withIcon && iconMode !== "inside" ? ` iconMode="${iconMode}"` : ""}${icon && iconLeft ? figma.code` iconLeft={${icon}}` : ""}${icon && iconRight ? figma.code` iconRight={${icon}}` : ""}`;

export default {
  example: iconOnly ? figma.code`<Button${base}${icons} />` : figma.code`<Button${base}${icons}>${label}</Button>`,
  imports: ['import { Button } from "@/components/ds/button"'],
  id: "button",
  metadata: { nestable: true },
};
