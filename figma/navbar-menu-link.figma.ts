// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1640-2156
// source=registry/ds/navbar.tsx
// component=NavbarMenuLink
// figma-ignore: State (Hover es automático)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const description = instance.getString("Description");
const showIcon = instance.getBoolean("Show icon");

const swap = instance.getInstanceSwap("Icon");
const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;

export default {
  example: figma.code`<NavbarMenuLink href="#"${showIcon && icon ? figma.code` icon={${icon}}` : ""} label="${label}" description="${description}" />`,
  imports: ['import { NavbarMenuLink } from "@/components/ds/navbar"'],
  id: "navbar-menu-link",
  metadata: { nestable: true },
};
