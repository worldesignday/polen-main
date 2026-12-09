import { Button } from "@/registry/ds/button";
import { CheckCircle } from "@/registry/ds/icons";
import { Modal, ModalBody, ModalClose, ModalFooter, ModalHeader } from "@/registry/ds/modal";
import { block, define, jsx } from "./types";

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    align: { type: "select", options: ["left", "center"], default: "left", label: "Alineación" },
    layout: { type: "select", options: ["right", "full", "split", "stacked"], default: "right", label: "Footer" },
    title: { type: "text", default: "Cambiar de comisión" },
    subtitle: { type: "text", default: "El cambio se aplica desde la próxima clase.", label: "Subtítulo" },
    icon: { type: "boolean", default: false, label: "Icono" },
    closable: { type: "boolean", default: true, label: "Con ✕" },
  },
  render: (v) => (
    <Modal size={v.size as never} trigger={<Button variant="stroke">Abrir modal</Button>}>
      <ModalHeader title={v.title} subtitle={v.subtitle || undefined} icon={v.icon ? <CheckCircle /> : undefined} align={v.align as never} closable={v.closable} />
      <ModalBody>Vas a pasar de la comisión de la mañana a la de la tarde. Tus notas y asistencias se conservan.</ModalBody>
      <ModalFooter layout={v.layout as never}>
        <ModalClose>
          <Button variant="stroke" fullWidth={v.layout === "full" || v.layout === "stacked"}>
            Cancelar
          </Button>
        </ModalClose>
        <ModalClose>
          <Button fullWidth={v.layout === "full" || v.layout === "stacked"}>Cambiar comisión</Button>
        </ModalClose>
      </ModalFooter>
    </Modal>
  ),
  snippet: (v) =>
    block("Modal", { size: v.size, trigger: '{<Button variant="stroke">Abrir modal</Button>}' }, { size: "md" }, [
      jsx("ModalHeader", { title: v.title, subtitle: v.subtitle, icon: v.icon ? "{<CheckCircle />}" : undefined, align: v.align, closable: v.closable ? undefined : "{false}" }, { align: "left" }),
      "<ModalBody>…</ModalBody>",
      block("ModalFooter", { layout: v.layout }, { layout: "right" }, ['<ModalClose>\n  <Button variant="stroke">Cancelar</Button>\n</ModalClose>', "<Button onClick={save}>Cambiar comisión</Button>"]),
    ]),
});
