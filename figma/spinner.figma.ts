// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1604-11179
// source=registry/ds/spinner.tsx
// component=Spinner
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg", xl: "xl" });

export default {
  example: figma.code`<Spinner${size !== "md" ? ` size="${size}"` : ""} label="Cargando" />`,
  imports: ['import { Spinner } from "@/components/ds/spinner"'],
  id: "spinner",
  metadata: { nestable: true },
};
