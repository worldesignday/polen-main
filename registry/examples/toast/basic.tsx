"use client";

import { Button } from "@/registry/ds/button";
import { ToastProvider, useToast } from "@/registry/ds/toast";

function Triggers() {
  const toast = useToast();
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="tonal" size="sm" onClick={() => toast({ color: "success", title: "Cambios guardados" })}>
        Éxito
      </Button>
      <Button
        variant="tonal"
        size="sm"
        onClick={() =>
          toast({
            color: "danger",
            title: "No se pudo enviar",
            description: "Revisá tu conexión. Tu borrador quedó guardado.",
            action: { label: "Reintentar", onClick: () => {} },
          })
        }
      >
        Error con acción
      </Button>
      <Button variant="tonal" size="sm" onClick={() => toast({ title: "Enlace copiado" })}>
        Neutro
      </Button>
    </div>
  );
}

// En una app real, <ToastProvider> va una sola vez en el layout raíz
export default function ToastBasic() {
  return (
    <ToastProvider>
      <Triggers />
    </ToastProvider>
  );
}
