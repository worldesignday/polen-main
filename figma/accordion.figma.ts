// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1431-2171
// source=registry/ds/accordion.tsx
// component=Accordion
import figma from "figma";

const instance = figma.selectedInstance;

const variant = instance.getEnum("Style", { Divider: "divider", Cards: "cards" });
const size = instance.getEnum("Size", { sm: "sm", md: "md" });

// Toggle y Accent viven en cada .Accordion item en Figma, pero en código se definen una vez, en el grupo
let toggle = "chevron";
let accent = true;
const open: string[] = [];
const items: unknown[] = [];
let index = 0;
for (const item of instance.findLayers((n) => n.type === "INSTANCE" && n.name === ".Accordion item")) {
  if (item.type !== "INSTANCE") continue;
  index++;
  const value = String(index);
  if (index === 1) {
    toggle = item.getEnum("Toggle", { Chevron: "chevron", Plus: "plus", Capsule: "capsule" }) ?? "chevron";
    accent = item.getBoolean("Accent");
  }
  const title = item.getString("Title");
  const content = item.getString("Content");
  const number = item.getString("Number");
  const leading = item.getEnum("Leading", { None: "none", Icon: "icon", Number: "number" });
  const state = item.getEnum("State", { Closed: "closed", Hover: "closed", Open: "open", Disabled: "disabled" });
  const showAction = item.getBoolean("Show action");
  const swap = item.getInstanceSwap("Icon swap");
  const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;
  const actionInstance = item.findInstance("Action");
  const action = !showAction ? undefined : actionInstance && actionInstance.type === "INSTANCE" ? actionInstance.executeTemplate().example : figma.code`<Button variant="text" size="sm">…</Button>`;
  if (state === "open") open.push(`"${value}"`);
  items.push(figma.code`  <AccordionItem value="${value}" title="${title}"${leading === "icon" && icon ? figma.code` icon={${icon}}` : ""}${leading === "number" ? ` number="${number}"` : ""}${action ? figma.code` action={${action}}` : ""}${state === "disabled" ? " disabled" : ""}>
    ${content}
  </AccordionItem>
`);
}
if (!items.length) items.push(`  {/* <AccordionItem value="…" title="…">…</AccordionItem> */}
`);

export default {
  example: figma.code`<Accordion defaultValue={[${open.join(", ")}]}${variant !== "divider" ? ` variant="${variant}"` : ""}${toggle !== "chevron" ? ` toggle="${toggle}"` : ""}${size !== "md" ? ` size="${size}"` : ""}${accent ? "" : " accent={false}"}>
${items}</Accordion>`,
  imports: ['import { Accordion, AccordionItem } from "@/components/ds/accordion"', 'import { Button } from "@/components/ds/button"'],
  id: "accordion",
  metadata: { nestable: false },
};
