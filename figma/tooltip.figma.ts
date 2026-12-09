// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=197-874
// source=registry/ds/tooltip.tsx
// component=Tooltip
// figma-ignore: Open (en código se abre solo, con hover o foco)
import figma from "figma";

const instance = figma.selectedInstance;

const content = instance.getString("Title tooltip");
const description = instance.getString("Description tooltip");
const showDescription = instance.getEnum("Description", { False: false, True: true });
const helpIcon = instance.getEnum("Help icon", { False: false, True: true });
// En Figma "Arrow" dice dónde está la flecha; en código, de qué lado del disparador va el tooltip
const side = instance.getEnum("Arrow", { None: "top", Left: "right", "Bottom Left": "top", "Bottom Center": "top", "Bottom Right": "top", Right: "left", "Top Right": "bottom", "Top Center": "bottom", "Top Left": "bottom" });
const align = instance.getEnum("Arrow", { None: "center", Left: "center", "Bottom Left": "start", "Bottom Center": "center", "Bottom Right": "end", Right: "center", "Top Right": "end", "Top Center": "center", "Top Left": "start" });
const arrow = instance.getEnum("Arrow", { None: false, Left: true, "Bottom Left": true, "Bottom Center": true, "Bottom Right": true, Right: true, "Top Right": true, "Top Center": true, "Top Left": true });

const swap = instance.getInstanceSwap("Icon");
const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;
// Con "Help icon" el disparador es el ícono de ayuda; si no, lo pone quien usa el tooltip
const trigger = helpIcon && icon ? figma.code`<button type="button" aria-label="Ayuda">${icon}</button>` : "{/* elemento que dispara el tooltip */}";

export default {
  example: figma.code`<Tooltip content="${content}"${showDescription ? ` description="${description}"` : ""}${side !== "top" ? ` side="${side}"` : ""}${align !== "center" ? ` align="${align}"` : ""}${arrow ? "" : " arrow={false}"}>
  ${trigger}
</Tooltip>`,
  imports: ['import { Tooltip } from "@/components/ds/tooltip"'],
  id: "tooltip",
  metadata: { nestable: true },
};
