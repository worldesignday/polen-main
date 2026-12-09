"use client";

import { useEffect, useState } from "react";
import { Progress } from "@/registry/ds/progress";

export default function ProgressBasic() {
  const [value, setValue] = useState(15);
  // Simula una subida que se reinicia al completar
  useEffect(() => {
    const id = setInterval(() => setValue((v) => (v >= 100 ? 0 : Math.min(100, v + 9))), 900);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex w-72 flex-col gap-6">
      <Progress value={value} label="Subiendo certificado.pdf" showValue />
      <Progress value={3} max={8} label="Pasos completados" showValue size="lg" />
      <Progress value={null} label="Preparando tu informe" size="sm" />
    </div>
  );
}
