import { Button } from "@/registry/ds/button";
import { Modal, ModalBody, ModalClose, ModalFooter, ModalHeader } from "@/registry/ds/modal";

export default function ModalBasic() {
  return (
    <Modal trigger={<Button variant="stroke">Abrir modal</Button>}>
      <ModalHeader title="Cambiar de comisión" subtitle="El cambio se aplica desde la próxima clase." />
      <ModalBody>
        Vas a pasar de la comisión de la mañana a la de la tarde. Tus notas y asistencias se conservan.
      </ModalBody>
      <ModalFooter>
        <ModalClose>
          <Button variant="stroke">Cancelar</Button>
        </ModalClose>
        <ModalClose>
          <Button>Cambiar comisión</Button>
        </ModalClose>
      </ModalFooter>
    </Modal>
  );
}
