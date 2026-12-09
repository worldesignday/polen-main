"use client";

import { useState } from "react";
import { Button } from "@/registry/ds/button";

export default function ButtonLoading() {
  const [saving, setSaving] = useState(false);

  // Simula un guardado: el botón conserva su ancho y el foco mientras espera
  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 2000);
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button loading={saving} onClick={save}>
        Guardar cambios
      </Button>
      <Button variant="stroke" loading>
        Guardando
      </Button>
      <Button variant="tonal" loading>
        Exportando
      </Button>
    </div>
  );
}
