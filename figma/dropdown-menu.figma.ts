// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1612-1738
// source=registry/ds/menu.tsx
// component=Menu
import figma from "figma";

const instance = figma.selectedInstance;

// El menú no tiene propiedades: todo sale de los .Dropdown item anidados y del label del grupo
const groupText = instance.findText("Group label");
const groupLabel = groupText && groupText.type === "TEXT" ? groupText.textContent : undefined;

const items: unknown[] = [];
const destructive: unknown[] = [];
for (const item of instance.findLayers((n) => n.type === "INSTANCE" && (n.name.startsWith("Item") || n.name === "Destructive item"))) {
  if (item.type !== "INSTANCE") continue;
  const label = item.getString("Label");
  const shortcut = item.getString("Shortcut");
  const showShortcut = item.getBoolean("Show shortcut");
  const type = item.getEnum("Type", { Default: "default", Destructive: "destructive" });
  const state = item.getEnum("State", { Default: "default", Hover: "default", Disabled: "disabled" });
  const row = figma.code`<MenuItem${showShortcut ? ` shortcut="${shortcut}"` : ""}${type === "destructive" ? " destructive" : ""}${state === "disabled" ? " disabled" : ""}>${label}</MenuItem>
`;
  (type === "destructive" ? destructive : items).push(figma.code`${groupLabel && type !== "destructive" ? "    " : "  "}${row}`);
}
if (!items.length) items.push(`  {/* <MenuItem>…</MenuItem> */}
`);

export default {
  example: figma.code`<Menu trigger={<Button variant="stroke" iconOnly={<DotsVertical />} aria-label="Más opciones" />}>
${groupLabel ? figma.code`  <MenuGroup label="${groupLabel}">
${items}  </MenuGroup>
` : items}${destructive.length ? figma.code`  <MenuSeparator />
${destructive}` : ""}</Menu>`,
  imports: ['import { Menu, MenuGroup, MenuItem, MenuSeparator } from "@/components/ds/menu"', 'import { Button } from "@/components/ds/button"', 'import { DotsVertical } from "@/components/ds/icons"'],
  id: "dropdown-menu",
  metadata: { nestable: false },
};
