import { Button } from "@/registry/ds/button";
import { Modal, ModalBody, ModalClose, ModalFooter, ModalHeader } from "@/registry/ds/modal";

export default function ModalScrollable() {
  return (
    <Modal size="lg" trigger={<Button variant="stroke">Ver términos</Button>}>
      <ModalHeader title="Términos de la beca" subtitle="Última actualización: marzo 2026" />
      <ModalBody className="max-h-64 space-y-3">
        {Array.from({ length: 8 }, (_, i) => (
          <p key={i}>
            {i + 1}. La beca cubre el porcentaje indicado de la matrícula mientras mantengas un promedio igual o
            superior a 7 y no adeudes materias del ciclo anterior.
          </p>
        ))}
      </ModalBody>
      <ModalFooter divider>
        <ModalClose>
          <Button variant="stroke">Ahora no</Button>
        </ModalClose>
        <ModalClose>
          <Button>Aceptar términos</Button>
        </ModalClose>
      </ModalFooter>
    </Modal>
  );
}
