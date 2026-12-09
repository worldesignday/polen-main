// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1603-1715
// source=registry/ds/avatar.tsx
// component=Avatar
import figma from "figma";

const instance = figma.selectedInstance;

// En código se pasa el nombre completo; las iniciales se calculan solas
const initials = instance.getString("Initials");
const size = instance.getEnum("Size", { xs: "xs", sm: "sm", md: "md", lg: "lg", xl: "xl" });

export default {
  example: figma.code`<Avatar name="${initials}"${size !== "md" ? ` size="${size}"` : ""} />`,
  imports: ['import { Avatar } from "@/components/ds/avatar"'],
  id: "avatar",
  metadata: { nestable: true },
};
