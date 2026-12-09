import { Button } from "@/registry/ds/button";
import { AlertTriangle } from "@/registry/ds/icons";
import { Modal, ModalClose, ModalFooter, ModalHeader } from "@/registry/ds/modal";

export default function ModalConfirm() {
  return (
    <Modal size="sm" trigger={<Button variant="tonal">Dar de baja la materia</Button>}>
      <ModalHeader
        icon={<AlertTriangle />}
        align="center"
        closable={false}
        title="¿Dar de baja Cálculo I?"
        subtitle="Perdés el cupo y no podés volver a inscribirte este semestre."
      />
      <ModalFooter layout="full">
        <ModalClose>
          <Button variant="stroke">Cancelar</Button>
        </ModalClose>
        <ModalClose>
          <Button>Dar de baja</Button>
        </ModalClose>
      </ModalFooter>
    </Modal>
  );
}
