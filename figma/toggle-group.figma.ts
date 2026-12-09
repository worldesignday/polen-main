// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1635-1911
// source=registry/ds/toggle-group.tsx
// component=ToggleGroup
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { sm: "sm", md: "md" });
const radius = instance.getEnum("Radius", { Semi: "semi", Full: "full" });

// Cada .Toggle item anidado se lee directo; el Pressed define defaultValue
const items: unknown[] = [];
const pressed: string[] = [];
let index = 0;
for (const item of instance.findLayers((n) => n.type === "INSTANCE" && n.name.startsWith("Item"))) {
  if (item.type !== "INSTANCE") continue;
  index++;
  const value = `item-${index}`;
  const label = item.getString("Label");
  const showIcon = item.getBoolean("Show icon");
  const showLabel = item.getBoolean("Show label");
  const state = item.getEnum("State", { Default: "default", Hover: "default", Pressed: "pressed", Focus: "default", Disabled: "disabled" });
  const swap = item.getInstanceSwap("Icon");
  const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;
  if (state === "pressed") pressed.push(`"${value}"`);
  items.push(figma.code`  <ToggleItem value="${value}"${showIcon && icon ? figma.code` icon={${icon}}` : ""}${showLabel ? "" : ` aria-label="${label}"`}${state === "disabled" ? " disabled" : ""}>${showLabel ? label : ""}</ToggleItem>
`);
}
if (!items.length) items.push(`  {/* <ToggleItem value="…">…</ToggleItem> */}
`);

export default {
  example: figma.code`<ToggleGroup aria-label="…" defaultValue={[${pressed.join(", ")}]}${size !== "md" ? ` size="${size}"` : ""}${radius !== "semi" ? ` radius="${radius}"` : ""}>
${items}</ToggleGroup>`,
  imports: ['import { ToggleGroup, ToggleItem } from "@/components/ds/toggle-group"'],
  id: "toggle-group",
  metadata: { nestable: false },
};
