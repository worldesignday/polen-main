"use client";

import { useState } from "react";
import { Alert } from "@/registry/ds/alert";
import { Button } from "@/registry/ds/button";
import { ArrowUpRight } from "@/registry/ds/icons";

export default function AlertAction() {
  const [open, setOpen] = useState(true);
  if (!open) {
    return (
      <Button variant="tonal" size="sm" onClick={() => setOpen(true)}>
        Volver a mostrar
      </Button>
    );
  }
  return (
    <div className="w-full max-w-lg">
      <Alert
        color="danger"
        role="alert"
        title="No pudimos procesar el pago"
        onDismiss={() => setOpen(false)}
        action={
          <Button variant="text" size="sm" iconRight={<ArrowUpRight />}>
            Actualizar medio de pago
          </Button>
        }
      >
        La tarjeta terminada en 4821 fue rechazada. Tu inscripción queda reservada 48 horas.
      </Alert>
    </div>
  );
}
