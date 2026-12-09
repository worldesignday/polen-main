// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1640-2137
// source=registry/ds/navbar.tsx
// component=NavbarLink
// figma-ignore: Bar (el alto lo define el Navbar)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
// Link navega; Menu abre un desplegable (NavbarMenu con NavbarMenuLink adentro)
const type = instance.getEnum("Type", { Link: "link", Menu: "menu" });
const active = instance.getEnum("State", { Default: false, Hover: false, Active: true, Focus: false });

export default {
  example:
    type === "menu"
      ? figma.code`<NavbarMenu label="${label}">
  {/* <NavbarMenuLink href="…" label="…" /> */}
</NavbarMenu>`
      : figma.code`<NavbarLink href="#"${active ? " active" : ""}>${label}</NavbarLink>`,
  imports: ['import { NavbarLink, NavbarMenu } from "@/components/ds/navbar"'],
  id: "navbar-link",
  metadata: { nestable: true },
};
