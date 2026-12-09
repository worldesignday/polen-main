// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1640-2207
// source=registry/ds/navbar.tsx
// component=NavbarMobileLink
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const showIcon = instance.getBoolean("Show icon");
const active = instance.getEnum("State", { Default: false, Active: true });

const swap = instance.getInstanceSwap("Icon");
const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;

export default {
  example: figma.code`<NavbarMobileLink href="#"${showIcon && icon ? figma.code` icon={${icon}}` : ""}${active ? " active" : ""}>${label}</NavbarMobileLink>`,
  imports: ['import { NavbarMobileLink } from "@/components/ds/navbar"'],
  id: "navbar-mobile-link",
  metadata: { nestable: true },
};
