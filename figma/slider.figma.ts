// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1634-1779
// source=registry/ds/slider.tsx
// component=Slider
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const valueText = instance.getString("Value");
const showLabel = instance.getBoolean("Show label");
const showValue = instance.getBoolean("Show value");
const range = instance.getEnum("Type", { Single: false, Range: true });
// Focus y Active son automáticos
const disabled = instance.getEnum("State", { Default: false, Focus: false, Active: false, Disabled: true });

const parsed = parseInt(valueText, 10);
const value = Number.isNaN(parsed) ? 50 : parsed;

export default {
  example: figma.code`<Slider${showLabel ? ` label="${label}"` : ` aria-label="${label}"`} defaultValue={${range ? `[${Math.max(0, value - 20)}, ${value}]` : value}}${showValue ? " showValue" : ""}${disabled ? " disabled" : ""} />`,
  imports: ['import { Slider } from "@/components/ds/slider"'],
  id: "slider",
  metadata: { nestable: true },
};
