// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1613-2360
// source=registry/ds/drawer.tsx
// component=Drawer
import figma from "figma";

const instance = figma.selectedInstance;

const title = instance.getString("Title");
const description = instance.getString("Description");
const showDescription = instance.getBoolean("Show description");
const showClose = instance.getBoolean("Show close");
const showFooter = instance.getBoolean("Show footer");
const side = instance.getEnum("Side", { Right: "right", Left: "left", Bottom: "bottom" });
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });

// Los botones del footer (Secondary / Primary) se resuelven con el template de Button
const secondaryInstance = instance.findInstance("Secondary");
const secondary = secondaryInstance && secondaryInstance.type === "INSTANCE" ? secondaryInstance.executeTemplate().example : '<Button variant="stroke">…</Button>';
const primaryInstance = instance.findInstance("Primary");
const primary = primaryInstance && primaryInstance.type === "INSTANCE" ? primaryInstance.executeTemplate().example : "<Button>…</Button>";

export default {
  example: figma.code`<Drawer trigger={<Button variant="stroke">Abrir</Button>}${side !== "right" ? ` side="${side}"` : ""}${size !== "md" ? ` size="${size}"` : ""}>
  <DrawerHeader title="${title}"${showDescription ? ` description="${description}"` : ""}${showClose ? "" : " closable={false}"} />
  <DrawerBody>
    {/* contenido */}
  </DrawerBody>${showFooter ? figma.code`
  <DrawerFooter>
    <DrawerClose>
      ${secondary}
    </DrawerClose>
    ${primary}
  </DrawerFooter>` : ""}
</Drawer>`,
  imports: ['import { Drawer, DrawerBody, DrawerClose, DrawerFooter, DrawerHeader } from "@/components/ds/drawer"', 'import { Button } from "@/components/ds/button"'],
  id: "drawer",
  metadata: { nestable: false },
};
