"use client";

import { Button } from "@/registry/ds/button";
import { ToastProvider, useToast } from "@/registry/ds/toast";

function Triggers() {
  const toast = useToast();
  const materias = ["Cálculo II", "Física I", "Álgebra"];

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="tonal" size="sm" onClick={() => materias.forEach((m, i) => window.setTimeout(() => toast({ color: "success", title: `Inscripción a ${m} confirmada` }), i * 250))}>
        Tres seguidos
      </Button>
      <Button
        variant="tonal"
        size="sm"
        onClick={() =>
          toast({
            color: "warning",
            title: "Materia dada de baja",
            description: "Liberaste tu lugar en Física I.",
            timeout: 0,
            action: { label: "Deshacer", onClick: () => {} },
          })
        }
      >
        Con Deshacer (no se cierra solo)
      </Button>
      <Button variant="tonal" size="sm" onClick={() => toast({ color: "danger", title: "Se cortó la sesión", description: "Volvé a ingresar para seguir." })}>
        Error (prioridad alta)
      </Button>
    </div>
  );
}

/** Se apilan de a 3 (los demás esperan), se expanden al pasar el mouse, y se pueden arrastrar para cerrar. El error interrumpe al lector de pantalla */
export default function ToastStack() {
  return (
    <ToastProvider limit={3}>
      <Triggers />
    </ToastProvider>
  );
}
