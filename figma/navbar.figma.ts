// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1640-2577
// source=registry/ds/navbar.tsx
// component=Navbar
// figma-ignore: Collapsed (en código se pliega solo según `collapse`, por ancho)
import figma from "figma";

const instance = figma.selectedInstance;

const brand = instance.getString("Brand");
const showSearch = instance.getBoolean("Show search");
const showButton = instance.getBoolean("Show button");
const showAvatar = instance.getBoolean("Show avatar");
const size = instance.getEnum("Size", { md: "md", lg: "lg" });
const variant = instance.getEnum("Variant", { Solid: "solid", Translucent: "translucent" });

// Los .Navbar link anidados se leen directo; Button y Avatar, con sus templates
const links: unknown[] = [];
for (const link of instance.findLayers((n) => n.type === "INSTANCE" && (n.name === "Link" || n.name === "Menu trigger"))) {
  if (link.type !== "INSTANCE") continue;
  const label = link.getString("Label");
  const type = link.getEnum("Type", { Link: "link", Menu: "menu" });
  const active = link.getEnum("State", { Default: false, Hover: false, Active: true, Focus: false });
  links.push(
    type === "menu"
      ? figma.code`    <NavbarMenu label="${label}">
      {/* <NavbarMenuLink href="…" label="…" /> */}
    </NavbarMenu>
`
      : figma.code`    <NavbarLink href="#"${active ? " active" : ""}>${label}</NavbarLink>
`,
  );
}
if (!links.length) links.push(`    {/* <NavbarLink href="…">…</NavbarLink> */}
`);

const buttonInstance = instance.findInstance("Button");
const button = !showButton ? undefined : buttonInstance && buttonInstance.type === "INSTANCE" ? buttonInstance.executeTemplate().example : '<Button size="sm">…</Button>';
const avatarInstance = instance.findInstance("Avatar");
const avatar = !showAvatar ? undefined : avatarInstance && avatarInstance.type === "INSTANCE" ? avatarInstance.executeTemplate().example : '<Avatar name="…" size="sm" />';

export default {
  example: figma.code`<Navbar${size !== "md" ? ` size="${size}"` : ""}${variant !== "solid" ? ` variant="${variant}"` : ""}>
  <NavbarBrand href="/">
    <Logo />
    ${brand}
  </NavbarBrand>
  <NavbarNav>
${links}  </NavbarNav>
  <NavbarActions>${showSearch ? `
    <Button variant="stroke" size="sm" iconOnly={<Search />} aria-label="Buscar" />` : ""}${button ? figma.code`
    ${button}` : ""}${avatar ? figma.code`
    ${avatar}` : ""}
    <NavbarMobile>
      {/* un <NavbarMobileLink> por cada link */}
    </NavbarMobile>
  </NavbarActions>
</Navbar>`,
  imports: [
    'import { Navbar, NavbarActions, NavbarBrand, NavbarLink, NavbarMenu, NavbarMobile, NavbarNav } from "@/components/ds/navbar"',
    'import { Button } from "@/components/ds/button"',
    'import { Avatar } from "@/components/ds/avatar"',
    'import { Search } from "@/components/ds/icons"',
  ],
  id: "navbar",
  metadata: { nestable: false },
};
