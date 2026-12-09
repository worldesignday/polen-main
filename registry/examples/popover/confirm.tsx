"use client";

import { useState } from "react";
import { Chip } from "@/registry/ds/badge";
import { Button } from "@/registry/ds/button";
import { Popover, PopoverClose } from "@/registry/ds/popover";

/** Confirmación liviana, al lado de la acción. Para lo reversible o de poco costo; lo irreversible va a un Modal */
export default function PopoverConfirm() {
  const [inscripta, setInscripta] = useState(true);

  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-bg-elevated px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-fg">Física I · Comisión 2</p>
        <p className="text-xs text-fg-muted">Martes 14:00 · Lab 2</p>
      </div>
      {inscripta ? (
        <Popover side="bottom" align="end" title="¿Darte de baja de Física I?" description="Liberás tu lugar. Podés volver a inscribirte mientras haya cupo." trigger={<Button size="sm" variant="stroke">Darme de baja</Button>}>
          <div className="flex justify-end gap-2">
            <PopoverClose>
              <Button size="sm" variant="text">
                Cancelar
              </Button>
            </PopoverClose>
            <PopoverClose>
              <Button size="sm" onClick={() => setInscripta(false)}>
                Darme de baja
              </Button>
            </PopoverClose>
          </div>
        </Popover>
      ) : (
        <div className="flex items-center gap-3">
          <Chip size="sm" status="warning">
            Sin inscripción
          </Chip>
          <Button size="sm" variant="tonal" onClick={() => setInscripta(true)}>
            Inscribirme
          </Button>
        </div>
      )}
    </div>
  );
}
