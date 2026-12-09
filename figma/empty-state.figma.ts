// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1608-2128
// source=registry/ds/empty-state.tsx
// component=EmptyState
import figma from "figma";

const instance = figma.selectedInstance;

const title = instance.getString("Title");
const description = instance.getString("Description");
const showDescription = instance.getBoolean("Show description");
const showSecondary = instance.getBoolean("Show secondary");
const showIcon = instance.getBoolean("Show icon");
const size = instance.getEnum("Size", { sm: "sm", md: "md" });

// Los botones anidados (Primary / Secondary) se resuelven con el template de Button
const primaryInstance = instance.findInstance("Primary");
const primary = primaryInstance && primaryInstance.type === "INSTANCE" ? primaryInstance.executeTemplate().example : "<Button>…</Button>";
const secondaryInstance = instance.findInstance("Secondary");
const secondary = !showSecondary ? undefined : secondaryInstance && secondaryInstance.type === "INSTANCE" ? secondaryInstance.executeTemplate().example : '<Button variant="stroke">…</Button>';

export default {
  example: figma.code`<EmptyState${size !== "md" ? ` size="${size}"` : ""}
  title="${title}"${showDescription ? `
  description="${description}"` : ""}${showIcon ? `
  icon={<Search />}` : ""}
  actions={
    <>${secondary ? figma.code`
      ${secondary}` : ""}
      ${primary}
    </>
  }
/>`,
  imports: ['import { EmptyState } from "@/components/ds/empty-state"', 'import { Button } from "@/components/ds/button"', 'import { Search } from "@/components/ds/icons"'],
  id: "empty-state",
  metadata: { nestable: false },
};
