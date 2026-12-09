"use client";

import { useState } from "react";
import { Checkbox } from "@/registry/ds/checkbox";

const materias = ["Cálculo I", "Física I", "Programación"];

export default function CheckboxGroup() {
  const [selected, setSelected] = useState<string[]>(["Cálculo I"]);
  const all = selected.length === materias.length;

  return (
    <div className="flex flex-col gap-3">
      {/* El padre resume a los hijos: indeterminado cuando hay algunos, no todos */}
      <Checkbox
        label="Todas las materias"
        checked={all}
        indeterminate={selected.length > 0 && !all}
        onCheckedChange={(checked) => setSelected(checked ? materias : [])}
      />
      <div className="ml-7 flex flex-col gap-3">
        {materias.map((m) => (
          <Checkbox
            key={m}
            label={m}
            checked={selected.includes(m)}
            onCheckedChange={(checked) =>
              setSelected((prev) => (checked ? [...prev, m] : prev.filter((x) => x !== m)))
            }
          />
        ))}
      </div>
    </div>
  );
}
