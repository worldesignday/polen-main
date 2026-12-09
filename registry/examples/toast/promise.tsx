"use client";

import { useState } from "react";
import { Button } from "@/registry/ds/button";
import { Switch } from "@/registry/ds/switch";
import { ToastProvider, useToast } from "@/registry/ds/toast";

function Form() {
  const toast = useToast();
  const [falla, setFalla] = useState(false);

  const guardar = () =>
    new Promise<string>((resolve, reject) => {
      window.setTimeout(() => (falla ? reject(new Error("Sin conexión")) : resolve("3 cambios")), 1500);
    });

  return (
    <div className="flex flex-col items-center gap-4">
      <Button
        variant="tonal"
        onClick={() =>
          toast.promise(guardar(), {
            loading: "Guardando cambios…",
            success: (data) => ({ title: "Cambios guardados", description: `Se actualizaron ${data}.` }),
            error: { title: "No se pudo guardar", description: "Revisá la conexión. Tu borrador sigue acá.", action: { label: "Reintentar", onClick: () => {} } },
          })
        }
      >
        Guardar cambios
      </Button>
      <Switch size="sm" label="Simular error" checked={falla} onCheckedChange={setFalla} />
    </div>
  );
}

/** Un toast que sigue una promesa: muestra "cargando", y se convierte en éxito o error con lo que devuelva */
export default function ToastPromise() {
  return (
    <ToastProvider>
      <Form />
    </ToastProvider>
  );
}
