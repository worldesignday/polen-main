// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1635-1826
// source=registry/ds/toggle-group.tsx
// component=ToggleItem
// figma-ignore: Size, Radius (los define el ToggleGroup que lo contiene)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const showIcon = instance.getBoolean("Show icon");
const showLabel = instance.getBoolean("Show label");
const state = instance.getEnum("State", { Default: "default", Hover: "default", Pressed: "pressed", Focus: "default", Disabled: "disabled" });

const swap = instance.getInstanceSwap("Icon");
const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;

export default {
  example: figma.code`<ToggleItem value="…"${showIcon && icon ? figma.code` icon={${icon}}` : ""}${showLabel ? "" : ` aria-label="${label}"`}${state === "disabled" ? " disabled" : ""}>${showLabel ? label : ""}</ToggleItem>${state === "pressed" ? `
// activo: <ToggleGroup defaultValue={["…"]}>` : ""}`,
  imports: ['import { ToggleItem } from "@/components/ds/toggle-group"'],
  id: "toggle-item",
  metadata: { nestable: true },
};
