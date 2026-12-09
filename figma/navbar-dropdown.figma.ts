// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1640-2196
// source=registry/ds/navbar.tsx
// component=NavbarMenu
import figma from "figma";

const instance = figma.selectedInstance;

// El panel no tiene propiedades: los links salen de los .Navbar menu link anidados
const links: unknown[] = [];
for (const link of instance.findConnectedInstances((n) => n.codeConnectId() === "navbar-menu-link")) {
  if (link.type !== "INSTANCE") continue;
  links.push(figma.code`  ${link.executeTemplate().example}
`);
}
if (!links.length) links.push(`  {/* <NavbarMenuLink href="…" label="…" description="…" /> */}
`);

export default {
  example: figma.code`<NavbarMenu label="…" columns={2}>
${links}</NavbarMenu>`,
  imports: ['import { NavbarMenu, NavbarMenuLink } from "@/components/ds/navbar"'],
  id: "navbar-dropdown",
  metadata: { nestable: false },
};
