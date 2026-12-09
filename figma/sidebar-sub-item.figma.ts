// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1641-1824
// source=registry/ds/sidebar.tsx
// component=SidebarItem
import figma from "figma";

const instance = figma.selectedInstance;

// Un sub-ítem no es un componente: es un objeto de la prop `items` de SidebarItem
const label = instance.getString("Label");
const active = instance.getEnum("State", { Default: false, Hover: false, Active: true });

export default {
  example: figma.code`{ label: "${label}", href: "#"${active ? ", active: true" : ""} }
// un elemento de items={[…]} en <SidebarItem>`,
  imports: ['import { SidebarItem } from "@/components/ds/sidebar"'],
  id: "sidebar-sub-item",
  metadata: { nestable: true },
};
