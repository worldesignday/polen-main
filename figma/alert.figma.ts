// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1273-10025
// source=registry/ds/alert.tsx
// component=Alert
import figma from "figma";

const instance = figma.selectedInstance;

const title = instance.getString("Title");
const description = instance.getString("Description");
const actionLabel = instance.getString("Action label");
const showIcon = instance.getBoolean("Show icon");
const showTitle = instance.getBoolean("Show title");
const showDescription = instance.getBoolean("Show description");
const showAction = instance.getBoolean("Show action");
const dismissible = instance.getBoolean("Dismissible");
// Error se llama danger en código, como el rol de color
const color = instance.getEnum("Color", { Neutral: "neutral", Info: "info", Success: "success", Warning: "warning", Error: "danger" });
const variant = instance.getEnum("Style", { Subtle: "subtle", Outline: "outline", Solid: "solid" });
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });

// La acción es un Button Text anidado: se resuelve con su propio template
const actionInstance = instance.findInstance("Action");
const action = !showAction ? undefined : actionInstance && actionInstance.type === "INSTANCE" ? actionInstance.executeTemplate().example : figma.code`<Button variant="text" size="sm">${actionLabel}</Button>`;

const props = figma.code`${color !== "neutral" ? ` color="${color}"` : ""}${variant !== "subtle" ? ` variant="${variant}"` : ""}${size !== "md" ? ` size="${size}"` : ""}${showTitle ? ` title="${title}"` : ""}${showIcon ? "" : " icon={false}"}${dismissible ? " onDismiss={() => {}}" : ""}${action ? figma.code` action={${action}}` : ""}`;

export default {
  example: showDescription
    ? figma.code`<Alert${props}>
  ${description}
</Alert>`
    : figma.code`<Alert${props} />`,
  imports: ['import { Alert } from "@/components/ds/alert"', 'import { Button } from "@/components/ds/button"'],
  id: "alert",
  metadata: { nestable: false },
};
