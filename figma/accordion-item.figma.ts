// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1430-14726
// source=registry/ds/accordion.tsx
// component=AccordionItem
// figma-ignore: Toggle, Accent, Size (en código se definen una vez, en el Accordion)
import figma from "figma";

const instance = figma.selectedInstance;

const title = instance.getString("Title");
const content = instance.getString("Content");
const number = instance.getString("Number");
const leading = instance.getEnum("Leading", { None: "none", Icon: "icon", Number: "number" });
const state = instance.getEnum("State", { Closed: "closed", Hover: "closed", Open: "open", Disabled: "disabled" });
const showAction = instance.getBoolean("Show action");

const swap = instance.getInstanceSwap("Icon swap");
const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;
// La acción es un Button Text anidado: se resuelve con su propio template
const actionInstance = instance.findInstance("Action");
const action = !showAction ? undefined : actionInstance && actionInstance.type === "INSTANCE" ? actionInstance.executeTemplate().example : figma.code`<Button variant="text" size="sm">…</Button>`;

export default {
  example: figma.code`<AccordionItem value="…" title="${title}"${leading === "icon" && icon ? figma.code` icon={${icon}}` : ""}${leading === "number" ? ` number="${number}"` : ""}${action ? figma.code` action={${action}}` : ""}${state === "disabled" ? " disabled" : ""}>
  ${content}
</AccordionItem>${state === "open" ? `
// abierto: <Accordion defaultValue={["…"]}>` : ""}`,
  imports: ['import { AccordionItem } from "@/components/ds/accordion"', 'import { Button } from "@/components/ds/button"'],
  id: "accordion-item",
  metadata: { nestable: true },
};
