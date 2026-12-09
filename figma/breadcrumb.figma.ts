// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1310-1853
// source=registry/ds/breadcrumb.tsx
// component=Breadcrumb
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });

// Cada .Breadcrumb item anidado se lee directo: el primero no lleva separador
const rows: unknown[] = [];
let index = 0;
for (const item of instance.findLayers((n) => n.type === "INSTANCE" && n.name === ".Breadcrumb item")) {
  if (item.type !== "INSTANCE") continue;
  const type = item.getEnum("Type", { Link: "link", Current: "current", Ellipsis: "ellipsis" });
  const label = item.getString("Label");
  const hasIcon = item.getBoolean("Icon");
  const swap = item.getInstanceSwap("Icon swap");
  const icon = swap && swap.type === "INSTANCE" ? swap.executeTemplate().example : undefined;
  const first = index === 0 ? " separator={false}" : "";
  if (type === "ellipsis") rows.push(figma.code`  <BreadcrumbEllipsis />
`);
  else if (type === "current") rows.push(figma.code`  <BreadcrumbItem current${first}>${label}</BreadcrumbItem>
`);
  else rows.push(figma.code`  <BreadcrumbItem href="#"${first}${hasIcon && icon ? figma.code` icon={${icon}}` : ""}>${label}</BreadcrumbItem>
`);
  index++;
}
if (!rows.length) rows.push(`  {/* <BreadcrumbItem href="#">…</BreadcrumbItem> */}
`);

export default {
  example: figma.code`<Breadcrumb${size !== "md" ? ` size="${size}"` : ""}>
${rows}</Breadcrumb>`,
  imports: ['import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem } from "@/components/ds/breadcrumb"'],
  id: "breadcrumb",
  metadata: { nestable: false },
};
