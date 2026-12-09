"use client";

import { useState } from "react";
import { Button } from "@/registry/ds/button";
import { Chip } from "@/registry/ds/badge";
import { Checkbox } from "@/registry/ds/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/ds/table";

const rows = [
  { codigo: "MAT201", nombre: "Cálculo II", turno: "Mañana", cupo: 12 },
  { codigo: "FIS101", nombre: "Física I", turno: "Tarde", cupo: 3 },
  { codigo: "ALG101", nombre: "Álgebra", turno: "Noche", cupo: 24 },
  { codigo: "ING201", nombre: "Inglés técnico", turno: "Noche", cupo: 31 },
];

/** Selección múltiple: checkbox por fila, "todas" con estado indeterminado y una barra de acciones en lote */
export default function TableSelection() {
  const [selected, setSelected] = useState<Set<string>>(new Set(["FIS101"]));
  const all = selected.size === rows.length;
  const some = selected.size > 0 && !all;

  const toggle = (codigo: string, checked: boolean) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(codigo);
      else next.delete(codigo);
      return next;
    });

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex min-h-9 items-center justify-between gap-3 text-sm" aria-live="polite">
        <span className="text-fg-muted">{selected.size === 0 ? "Elegí materias para inscribirte" : `${selected.size} ${selected.size === 1 ? "seleccionada" : "seleccionadas"}`}</span>
        {selected.size > 0 && (
          <div className="flex gap-2">
            <Button size="sm" variant="text" onClick={() => setSelected(new Set())}>
              Limpiar
            </Button>
            <Button size="sm">Inscribirme a {selected.size}</Button>
          </div>
        )}
      </div>
      <Table size="sm">
        <TableHead>
          <TableRow>
            <TableHeader className="w-10">
              <Checkbox size="sm" aria-label="Seleccionar todas" checked={all} indeterminate={some} onCheckedChange={(c) => setSelected(c ? new Set(rows.map((r) => r.codigo)) : new Set())} />
            </TableHeader>
            <TableHeader>Materia</TableHeader>
            <TableHeader className="max-sm:hidden">Turno</TableHeader>
            <TableHeader align="right">Cupo</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => {
            const checked = selected.has(r.codigo);
            return (
              <TableRow key={r.codigo} selected={checked}>
                <TableCell>
                  <Checkbox size="sm" aria-label={`Seleccionar ${r.nombre}`} checked={checked} onCheckedChange={(c) => toggle(r.codigo, Boolean(c))} />
                </TableCell>
                <TableCell>
                  <span className="block font-medium text-fg">{r.nombre}</span>
                  <span className="block text-xs text-fg-muted">{r.codigo}</span>
                </TableCell>
                <TableCell className="text-fg-muted max-sm:hidden">{r.turno}</TableCell>
                <TableCell numeric>
                  {r.cupo <= 5 ? (
                    <Chip size="sm" status="warning">
                      {r.cupo}
                    </Chip>
                  ) : (
                    r.cupo
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
