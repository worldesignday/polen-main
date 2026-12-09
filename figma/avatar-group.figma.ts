// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1603-1761
// source=registry/ds/avatar.tsx
// component=AvatarGroup
import figma from "figma";

const instance = figma.selectedInstance;

const count = instance.getString("Count");
const showMore = instance.getBoolean("Show more");
const size = instance.getEnum("Size", { xs: "xs", sm: "sm", md: "md" });

// Los avatares anidados se resuelven con el template de Avatar
const avatars: unknown[] = [];
for (const avatar of instance.findLayers((n) => n.type === "INSTANCE" && n.name.startsWith("Avatar"))) {
  if (avatar.type !== "INSTANCE") continue;
  avatars.push(figma.code`  ${avatar.executeTemplate().example}
`);
}
if (!avatars.length) avatars.push(`  {/* <Avatar name="…" /> */}
`);

export default {
  example: figma.code`<AvatarGroup${size !== "sm" ? ` size="${size}"` : ""} max={4} label="…">
${avatars}</AvatarGroup>${showMore ? `
// "${count}" se calcula solo con los hijos que superan max` : ""}`,
  imports: ['import { Avatar, AvatarGroup } from "@/components/ds/avatar"'],
  id: "avatar-group",
  metadata: { nestable: false },
};
