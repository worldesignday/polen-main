"use client";

import { useState } from "react";
import { Button } from "@/registry/ds/button";
import { Drawer, DrawerBody, DrawerHeader } from "@/registry/ds/drawer";
import { Radio, RadioGroup } from "@/registry/ds/radio";

const opciones = [
  { value: "nombre", label: "Nombre", supporting: "A → Z" },
  { value: "cupo", label: "Cupo", supporting: "Primero las que tienen más lugares" },
  { value: "horario", label: "Horario", supporting: "Más temprano primero" },
];

/** Bottom sheet: desde abajo, para elegir una opción en móvil. Se cierra al elegir y el botón muestra el valor */
export default function DrawerBottomSheet() {
  const [open, setOpen] = useState(false);
  const [orden, setOrden] = useState("nombre");
  const actual = opciones.find((o) => o.value === orden)!;

  return (
    <Drawer side="bottom" open={open} onOpenChange={setOpen} trigger={<Button variant="stroke">Ordenar por: {actual.label}</Button>}>
      <DrawerHeader title="Ordenar por" closable={false} />
      <DrawerBody className="pb-6">
        <RadioGroup
          aria-label="Ordenar por"
          value={orden}
          onValueChange={(v) => {
            setOrden(String(v));
            setOpen(false);
          }}
        >
          {opciones.map((o) => (
            <Radio key={o.value} value={o.value} label={o.label} supporting={o.supporting} />
          ))}
        </RadioGroup>
      </DrawerBody>
    </Drawer>
  );
}
