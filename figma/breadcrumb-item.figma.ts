// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1309-1835
// source=registry/ds/breadcrumb.tsx
// component=BreadcrumbItem
// figma-ignore: Size (lo define el Breadcrumb que lo contiene), State (Hover es automático)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const hasIcon = instance.getBoolean("Icon");
const type = instance.getEnum("Type", { Link: "link", Current: "current", Ellipsis: "ellipsis" });

const swap = instance.getInstanceSwap("Icon swap");
const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;

export default {
  example:
    type === "ellipsis"
      ? figma.code`<BreadcrumbEllipsis />`
      : type === "current"
        ? figma.code`<BreadcrumbItem current>${label}</BreadcrumbItem>`
        : figma.code`<BreadcrumbItem href="#"${hasIcon && icon ? figma.code` icon={${icon}}` : ""}>${label}</BreadcrumbItem>`,
  imports: ['import { BreadcrumbEllipsis, BreadcrumbItem } from "@/components/ds/breadcrumb"'],
  id: "breadcrumb-item",
  metadata: { nestable: true },
};
