// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1642-1719
// source=registry/ds/footer.tsx
// component=FooterLink
// figma-ignore: State (Hover es automático)
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const external = instance.getEnum("External", { False: false, True: true });

export default {
  example: figma.code`<FooterLink href="#"${external ? " external" : ""}>${label}</FooterLink>`,
  imports: ['import { FooterLink } from "@/components/ds/footer"'],
  id: "footer-link",
  metadata: { nestable: true },
};
