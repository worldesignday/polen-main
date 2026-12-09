// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1275-2071
// source=registry/ds/alert.tsx
// component=Banner
import figma from "figma";

const instance = figma.selectedInstance;

const title = instance.getString("Title");
const description = instance.getString("Description");
const actionLabel = instance.getString("Action label");
const showIcon = instance.getBoolean("Show icon");
const showDescription = instance.getBoolean("Show description");
const showAction = instance.getBoolean("Show action");
const dismissible = instance.getBoolean("Dismissible");
const color = instance.getEnum("Color", { Neutral: "neutral", Info: "info", Success: "success", Warning: "warning", Error: "danger" });
const variant = instance.getEnum("Style", { Subtle: "subtle", Solid: "solid" });

const actionInstance = instance.findInstance("Action");
const action = !showAction ? undefined : actionInstance && actionInstance.type === "INSTANCE" ? actionInstance.executeTemplate().example : figma.code`<Button variant="text" size="sm">${actionLabel}</Button>`;

const props = figma.code`${color !== "neutral" ? ` color="${color}"` : ""}${variant !== "subtle" ? ` variant="${variant}"` : ""} title="${title}"${showIcon ? "" : " icon={false}"}${dismissible ? " onDismiss={() => {}}" : ""}${action ? figma.code` action={${action}}` : ""}`;

export default {
  example: showDescription
    ? figma.code`<Banner${props}>
  ${description}
</Banner>`
    : figma.code`<Banner${props} />`,
  imports: ['import { Banner } from "@/components/ds/alert"', 'import { Button } from "@/components/ds/button"'],
  id: "banner",
  metadata: { nestable: false },
};
