"use client";

import { useState } from "react";
import { Slider } from "@/registry/ds/slider";

export default function SliderBasic() {
  const [range, setRange] = useState<number | number[]>([20000, 80000]);
  return (
    <div className="flex w-80 flex-col gap-8">
      <Slider label="Volumen" defaultValue={40} showValue format={(v) => `${v}%`} />
      <Slider label="Cuota mensual" min={0} max={150000} step={5000} value={range} onValueChange={setRange} showValue format={(v) => `$ ${v.toLocaleString("es-AR")}`} />
      <Slider label="Deshabilitado" defaultValue={60} disabled />
    </div>
  );
}
