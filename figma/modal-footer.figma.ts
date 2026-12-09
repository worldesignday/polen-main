// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1412-13331
// source=registry/ds/modal.tsx
// component=ModalFooter
import figma from "figma";

const instance = figma.selectedInstance;

const divider = instance.getBoolean("Divider");
// Carousel (puntos de paso) todavía no está en código: se muestra como Right
const layout = instance.getEnum("Layout", { Right: "right", Full: "full", Split: "split", Stacked: "stacked", Carousel: "right" });
const carousel = instance.getEnum("Layout", { Right: false, Full: false, Split: false, Stacked: false, Carousel: true });

// Los botones anidados se resuelven con el template de Button
const buttons: unknown[] = [];
for (const button of instance.findConnectedInstances((n) => n.codeConnectId() === "button")) {
  if (button.type !== "INSTANCE") continue;
  buttons.push(figma.code`  ${button.executeTemplate().example}
`);
}
if (!buttons.length) buttons.push(`  {/* <Button>…</Button> */}
`);

export default {
  example: figma.code`<ModalFooter${layout !== "right" ? ` layout="${layout}"` : ""}${divider ? " divider" : ""}>
${buttons}</ModalFooter>${carousel ? `
// Carousel (puntos de paso) todavía no existe en código` : ""}`,
  imports: ['import { ModalFooter } from "@/components/ds/modal"'],
  id: "modal-footer",
  metadata: { nestable: true },
};
