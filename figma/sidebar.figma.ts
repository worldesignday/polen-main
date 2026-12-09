// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1641-2115
// source=registry/ds/sidebar.tsx
// component=Sidebar
import figma from "figma";

const instance = figma.selectedInstance;

const brand = instance.getString("Brand");
const showUser = instance.getBoolean("Show user");
// El botón de plegar aparece con `collapsible`
const showToggle = instance.getBoolean("Show toggle");
const collapsed = instance.getEnum("Collapsed", { False: false, True: true });
const variant = instance.getEnum("Variant", { Default: "default", Subtle: "subtle" });

// Recorre en orden: cada "Group label" abre un SidebarGroup; cada "Item" es un SidebarItem;
// los "Sub-item" que siguen a un Item de tipo Group van en su prop `items`
const nav: unknown[] = [];
let inGroup = false;
let pending: { label: string; icon: unknown; active: boolean; badge: string; group: boolean; subs: string[] } | null = null;
const flush = () => {
  if (!pending) return;
  const pad = inGroup ? "      " : "    ";
  const items = pending.group ? ` items={[${pending.subs.join(", ")}]}` : ' href="#"';
  nav.push(figma.code`${pad}<SidebarItem${items}${pending.icon ? figma.code` icon={${pending.icon}}` : ""}${pending.active ? " active" : ""}${pending.badge ? ` badge="${pending.badge}"` : ""}>${pending.label}</SidebarItem>
`);
  pending = null;
};
for (const layer of instance.findLayers((n) => (n.type === "TEXT" && n.name === "Group label") || (n.type === "INSTANCE" && (n.name === "Item" || n.name === "Sub-item")))) {
  if (layer.type === "TEXT") {
    flush();
    if (inGroup) nav.push(`    </SidebarGroup>
`);
    nav.push(`    <SidebarGroup label="${layer.textContent}">
`);
    inGroup = true;
  } else if (layer.type === "INSTANCE" && layer.name === "Sub-item") {
    if (pending) {
      const active = layer.getEnum("State", { Default: false, Hover: false, Active: true });
      pending.subs.push(`{ label: "${layer.getString("Label")}", href: "#"${active ? ", active: true" : ""} }`);
    }
  } else if (layer.type === "INSTANCE") {
    flush();
    const swap = layer.getInstanceSwap("Icon");
    pending = {
      label: layer.getString("Label"),
      icon: swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined,
      active: layer.getEnum("State", { Default: false, Hover: false, Active: true, Focus: false }) === true,
      badge: layer.getBoolean("Show badge") ? layer.getString("Badge") : "",
      group: layer.getEnum("Type", { Link: false, Group: true }) === true,
      subs: [],
    };
  }
}
flush();
if (inGroup) nav.push(`    </SidebarGroup>
`);
if (!nav.length) nav.push(`    {/* <SidebarItem href="…">…</SidebarItem> */}
`);

export default {
  example: figma.code`<Sidebar${showToggle ? " collapsible" : ""}${collapsed ? " defaultCollapsed" : ""}${variant !== "default" ? ` variant="${variant}"` : ""}>
  <SidebarHeader logo={<Logo />} href="/">
    ${brand}
  </SidebarHeader>
  <SidebarNav>
${nav}  </SidebarNav>${showUser ? `
  <SidebarFooter>
    {/* usuario: Avatar + nombre, o un Menu */}
  </SidebarFooter>` : ""}
</Sidebar>`,
  imports: ['import { Sidebar, SidebarFooter, SidebarGroup, SidebarHeader, SidebarItem, SidebarNav } from "@/components/ds/sidebar"'],
  id: "sidebar",
  metadata: { nestable: false },
};
