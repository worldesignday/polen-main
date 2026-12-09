// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1611-1720
// source=registry/ds/popover.tsx
// component=Popover
import figma from "figma";

const instance = figma.selectedInstance;

const title = instance.getString("Title");
const description = instance.getString("Description");
const showDescription = instance.getBoolean("Show description");
const showClose = instance.getBoolean("Show close");
const size = instance.getEnum("Size", { md: "md", lg: "lg" });

export default {
  example: figma.code`<Popover trigger={<Button variant="stroke">Abrir</Button>} title="${title}"${showDescription ? ` description="${description}"` : ""}${showClose ? " closable" : ""}${size !== "md" ? ` size="${size}"` : ""}>
  {/* contenido */}
</Popover>`,
  imports: ['import { Popover } from "@/components/ds/popover"', 'import { Button } from "@/components/ds/button"'],
  id: "popover",
  metadata: { nestable: false },
};
