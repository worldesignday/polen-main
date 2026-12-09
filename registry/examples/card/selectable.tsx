"use client";

import { useState } from "react";
import { Badge } from "@/registry/ds/badge";
import { Card } from "@/registry/ds/card";
import { Radio, RadioGroup } from "@/registry/ds/radio";

const planes = [
  { value: "mensual", nombre: "Mensual", precio: "$ 20.500", detalle: "Se debita el 10 de cada mes.", tag: undefined },
  { value: "cuatrimestral", nombre: "Cuatrimestral", precio: "$ 98.400", detalle: "Un pago por cuatrimestre.", tag: "Ahorrás 20 %" },
  { value: "anual", nombre: "Anual", precio: "$ 172.200", detalle: "Un pago al inicio del año.", tag: "Ahorrás 30 %" },
];

/** Cards como opciones: un RadioGroup real adentro; la card marcada cambia el borde con `has-data-checked` */
export default function CardSelectable() {
  const [plan, setPlan] = useState("cuatrimestral");

  return (
    <RadioGroup aria-label="Plan de pago" value={plan} onValueChange={(v) => setPlan(String(v))} className="w-full max-w-lg">
      {planes.map((p) => (
        <Card key={p.value} padding="sm" className="transition-colors has-data-checked:border-primary-accent has-data-checked:bg-primary-faint">
          <Radio
            value={p.value}
            className="p-(--card-pad)"
            label={
              <span className="flex flex-wrap items-center gap-2">
                <span className="font-medium">{p.nombre}</span>
                {p.tag && <Badge size="sm">{p.tag}</Badge>}
                <span className="ml-auto font-semibold tabular-nums">{p.precio}</span>
              </span>
            }
            supporting={p.detalle}
          />
        </Card>
      ))}
    </RadioGroup>
  );
}
