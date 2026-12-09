// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1201-2149
// source=registry/ds/badge.tsx
// component=Chip
// figma-ignore: State (Hover, Focus y Pressed son automáticos)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
// Status informa (no es interactivo); Link navega; Media es un chip con avatar a la izquierda
const type = instance.getEnum("Type", { Link: "link", Status: "status", Media: "media" });
const status = instance.getEnum("Color", { Success: "success", Warning: "warning", Error: "danger", None: "" });
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const radius = instance.getEnum("Radius", { Full: "full", Semi: "semi" });
const showLeft = instance.getBoolean("Icon left");
const showRight = instance.getBoolean("Icon right");

const leftSwap = instance.getInstanceSwap("Icon left swap");
const left = leftSwap && leftSwap.type === "INSTANCE" ? leftSwap.executeTemplate().example : undefined;
const rightSwap = instance.getInstanceSwap("Icon right swap");
const right = rightSwap && rightSwap.type === "INSTANCE" ? rightSwap.executeTemplate().example : undefined;

const role = type === "status" && status ? ` status="${status}"` : type === "link" ? ' href="#"' : "";

export default {
  example: figma.code`<Chip${role}${size !== "md" ? ` size="${size}"` : ""}${radius !== "full" ? ` radius="${radius}"` : ""}${showLeft && left ? figma.code` iconLeft={${left}}` : ""}${showRight && right ? figma.code` iconRight={${right}}` : ""}>${label}</Chip>`,
  imports: ['import { Chip } from "@/components/ds/badge"'],
  id: "chip",
  metadata: { nestable: true },
};
