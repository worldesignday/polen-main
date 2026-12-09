// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1612-1737
// source=registry/ds/menu.tsx
// component=MenuItem
// figma-ignore: Show icon (en código el ícono se pasa en la prop icon, no hay swap en Figma)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const shortcut = instance.getString("Shortcut");
const showShortcut = instance.getBoolean("Show shortcut");
const type = instance.getEnum("Type", { Default: "default", Destructive: "destructive" });
const state = instance.getEnum("State", { Default: "default", Hover: "default", Disabled: "disabled" });

export default {
  example: figma.code`<MenuItem${showShortcut ? ` shortcut="${shortcut}"` : ""}${type === "destructive" ? " destructive" : ""}${state === "disabled" ? " disabled" : ""}>${label}</MenuItem>`,
  imports: ['import { MenuItem } from "@/components/ds/menu"'],
  id: "dropdown-item",
  metadata: { nestable: true },
};
