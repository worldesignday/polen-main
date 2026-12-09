// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1640-2243
// source=registry/ds/navbar.tsx
// component=NavbarMobile
import figma from "figma";

const instance = figma.selectedInstance;

// El drawer no tiene propiedades: los links salen de los .Navbar mobile link anidados
const links: unknown[] = [];
for (const link of instance.findConnectedInstances((n) => n.codeConnectId() === "navbar-mobile-link")) {
  if (link.type !== "INSTANCE") continue;
  links.push(figma.code`  ${link.executeTemplate().example}
`);
}
if (!links.length) links.push(`  {/* <NavbarMobileLink href="…">…</NavbarMobileLink> */}
`);

export default {
  example: figma.code`<NavbarMobile>
${links}</NavbarMobile>
// Va dentro de <NavbarActions>; los grupos se arman con <NavbarMobileGroup label="…">`,
  imports: ['import { NavbarMobile, NavbarMobileGroup, NavbarMobileLink } from "@/components/ds/navbar"'],
  id: "navbar-drawer",
  metadata: { nestable: false },
};
