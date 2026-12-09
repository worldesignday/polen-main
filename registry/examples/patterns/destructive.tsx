"use client";

import { useState } from "react";
import { Button } from "@/registry/ds/button";
import { AlertTriangle } from "@/registry/ds/icons";
import { Modal, ModalClose, ModalFooter, ModalHeader } from "@/registry/ds/modal";
import { ToastProvider, useToast } from "@/registry/ds/toast";

function Flow() {
  const toast = useToast();
  const [gone, setGone] = useState(false);
  if (gone) {
    return (
      <Button variant="stroke" onClick={() => setGone(false)}>
        Restaurar (demo)
      </Button>
    );
  }
  return (
    <Modal size="sm" trigger={<Button variant="stroke">Dar de baja Cálculo I</Button>}>
      <ModalHeader icon={<AlertTriangle />} align="center" closable={false} title="¿Dar de baja Cálculo I?" subtitle="Perdés el cupo. Podés volver a inscribirte el próximo semestre." />
      <ModalFooter layout="full">
        <ModalClose>
          <Button variant="stroke">Cancelar</Button>
        </ModalClose>
        <ModalClose>
          <Button
            onClick={() => {
              setGone(true);
              toast({ title: "Diste de baja Cálculo I", description: "Tenés 10 segundos para deshacerlo.", timeout: 10000, action: { label: "Deshacer", onClick: () => setGone(false) } });
            }}
          >
            Dar de baja
          </Button>
        </ModalClose>
      </ModalFooter>
    </Modal>
  );
}

export default function PatternDestructive() {
  return (
    <ToastProvider>
      <Flow />
    </ToastProvider>
  );
}
