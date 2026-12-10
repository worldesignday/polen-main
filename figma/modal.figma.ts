// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1415-2182
// source=registry/ds/modal.tsx
// component=Modal
import figma from "figma";

const instance = figma.selectedInstance;

// Los 8 tipos son recetas: se arman componiendo header, body y footer
const type = instance.getEnum("Type", { Dialog: "Dialog", Confirm: "Confirm", Scrollable: "Scrollable", Form: "Form", Code: "Code", Survey: "Survey", Onboarding: "Onboarding", Celebration: "Celebration" });
const size = instance.getEnum("Size", { md: "md", sm: "sm", lg: "lg" });

// Header y Footer son .Modal header / .Modal footer: se resuelven con sus propios templates
const headerInstance = instance.findInstance("Header");
const header = headerInstance && headerInstance.type === "INSTANCE" ? headerInstance.executeTemplate().example : '<ModalHeader title="…" />';
const footerInstance = instance.findInstance("Footer");
const footer = footerInstance && footerInstance.type === "INSTANCE" ? footerInstance.executeTemplate().example : undefined;

export default {
  example: figma.code`<Modal trigger={<Button>Abrir</Button>}${size !== "md" ? ` size="${size}"` : ""}>
  ${header}
  <ModalBody>
    {/* contenido */}
  </ModalBody>${footer ? figma.code`
  ${footer}` : ""}
</Modal>
// Receta "${type}": ver /especialidades/digital/componentes/modal`,
  imports: ['import { Modal, ModalBody, ModalFooter, ModalHeader } from "@/components/ds/modal"', 'import { Button } from "@/components/ds/button"'],
  id: "modal",
  metadata: { nestable: false },
};
