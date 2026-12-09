// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1641-1814
// source=registry/ds/sidebar.tsx
// component=SidebarItem
// figma-ignore: Collapsed (lo decide el Sidebar)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const badge = instance.getString("Badge");
const showBadge = instance.getBoolean("Show badge");
// Link navega; Group despliega sub-ítems (prop items)
const group = instance.getEnum("Type", { Link: false, Group: true });
const active = instance.getEnum("State", { Default: false, Hover: false, Active: true, Focus: false });

const swap = instance.getInstanceSwap("Icon");
const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;

export default {
  example: figma.code`<SidebarItem${group ? ' items={[/* { label: "…", href: "…" } */]}' : ' href="#"'}${icon ? figma.code` icon={${icon}}` : ""}${active ? " active" : ""}${showBadge ? ` badge="${badge}"` : ""}>${label}</SidebarItem>`,
  imports: ['import { SidebarItem } from "@/components/ds/sidebar"'],
  id: "sidebar-item",
  metadata: { nestable: true },
};
