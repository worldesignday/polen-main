// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1607-1742
// source=registry/ds/link.tsx
// component=Link
// figma-ignore: State (Hover y Focus son automáticos)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const external = instance.getBoolean("External");
const variant = instance.getEnum("Variant", { Inline: "inline", Standalone: "standalone", Neutral: "neutral" });

export default {
  example: figma.code`<Link href="#"${variant !== "inline" ? ` variant="${variant}"` : ""}${external ? " external" : ""}>${label}</Link>`,
  imports: ['import { Link } from "@/components/ds/link"'],
  id: "link",
  metadata: { nestable: true },
};
