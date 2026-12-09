// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1604-11186
// source=registry/ds/skeleton.tsx
// component=Skeleton
import figma from "figma";

const instance = figma.selectedInstance;

// Text toma el alto de una línea; Rect y Circle necesitan medidas
const variant = instance.getEnum("Variant", { Text: "text", Rect: "rect", Circle: "circle" });

export default {
  example:
    variant === "rect"
      ? figma.code`<Skeleton variant="rect" width="100%" height={96} />`
      : variant === "circle"
        ? figma.code`<Skeleton variant="circle" width={40} height={40} />`
        : figma.code`<Skeleton />`,
  imports: ['import { Skeleton } from "@/components/ds/skeleton"'],
  id: "skeleton",
  metadata: { nestable: true },
};
