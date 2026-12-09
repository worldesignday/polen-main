// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1394-2328
// source=registry/ds/tabs.tsx
// component=Tabs
import figma from "figma";

const instance = figma.selectedInstance;

// Marker (óvalo a mano) queda solo en Figma: en código se muestra como underline
const variant = instance.getEnum("Style", { Underline: "underline", Solid: "solid", Segmented: "segmented", Outline: "outline", Marker: "underline" });
const marker = instance.getEnum("Style", { Underline: false, Solid: false, Segmented: false, Outline: false, Marker: true });
const size = instance.getEnum("Size", { sm: "sm", md: "md" });
const radius = instance.getEnum("Radius", { Full: "full", Semi: "semi" });

// Cada .Tab item anidado se lee directo; el Active define defaultValue
const tabs: unknown[] = [];
const panels: string[] = [];
let active = "tab-1";
let index = 0;
for (const item of instance.findLayers((n) => n.type === "INSTANCE" && n.name === ".Tab item")) {
  if (item.type !== "INSTANCE") continue;
  index++;
  const value = `tab-${index}`;
  const label = item.getString("Label");
  const state = item.getEnum("State", { Default: "default", Hover: "default", Active: "active", Disabled: "disabled" });
  if (state === "active") active = value;
  const hasIcon = item.getBoolean("Icon leading");
  const swap = item.getInstanceSwap("Leading swap");
  const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;
  const hasBadge = item.getBoolean("Badge");
  tabs.push(figma.code`    <Tab value="${value}"${hasIcon && icon ? figma.code` icon={${icon}}` : ""}${hasBadge ? ' badge="…"' : ""}${state === "disabled" ? " disabled" : ""}>${label}</Tab>
`);
  panels.push(`  <TabPanel value="${value}">…</TabPanel>
`);
}
if (!tabs.length) {
  tabs.push(`    {/* <Tab value="…">…</Tab> */}
`);
  panels.push(`  {/* <TabPanel value="…">…</TabPanel> */}
`);
}

export default {
  example: figma.code`<Tabs defaultValue="${active}"${variant !== "underline" ? ` variant="${variant}"` : ""}${size !== "md" ? ` size="${size}"` : ""}${radius !== "full" ? ` radius="${radius}"` : ""}>
  <TabList aria-label="…">
${tabs}  </TabList>
${panels.join("")}</Tabs>${marker ? `
// Marker queda solo en Figma: en código se ve como underline` : ""}`,
  imports: ['import { Tab, TabList, TabPanel, Tabs } from "@/components/ds/tabs"'],
  id: "tabs",
  metadata: { nestable: false },
};
