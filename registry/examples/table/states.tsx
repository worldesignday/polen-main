"use client";

import { useState } from "react";
import { Button } from "@/registry/ds/button";
import { Chip } from "@/registry/ds/badge";
import { Search } from "@/registry/ds/icons";
import { Skeleton } from "@/registry/ds/skeleton";
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "@/registry/ds/table";
import { ToggleGroup, ToggleItem } from "@/registry/ds/toggle-group";

const rows = [
  { codigo: "MAT201", nombre: "Cálculo II", docente: "Julia Arce", estado: "success" as const },
  { codigo: "FIS101", nombre: "Física I", docente: "Martín Ferro", estado: "warning" as const },
  { codigo: "ALG101", nombre: "Álgebra", docente: "Pedro Núñez", estado: "danger" as const },
];
const label = { success: "Regular", warning: "En riesgo", danger: "Libre" };

/** Los tres estados de una tabla: cargando (skeleton con la misma grilla), vacía (TableEmpty) y con datos */
export default function TableStates() {
  const [state, setState] = useState<"loading" | "empty" | "data">("loading");

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <ToggleGroup aria-label="Estado de la tabla" size="sm" value={[state]} onValueChange={(v) => v[0] && setState(v[0] as typeof state)}>
        <ToggleItem value="loading">Cargando</ToggleItem>
        <ToggleItem value="empty">Vacía</ToggleItem>
        <ToggleItem value="data">Con datos</ToggleItem>
      </ToggleGroup>

      <div aria-busy={state === "loading"} aria-live="polite">
        <Table size="sm">
          <TableHead>
            <TableRow>
              <TableHeader>Materia</TableHeader>
              <TableHeader>Docente</TableHeader>
              <TableHeader>Estado</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {state === "loading" &&
              [0, 1, 2].map((i) => (
                <TableRow key={i} aria-hidden>
                  <TableCell>
                    <Skeleton width={i === 1 ? "55%" : "70%"} />
                  </TableCell>
                  <TableCell>
                    <Skeleton width="60%" />
                  </TableCell>
                  <TableCell>
                    <Skeleton width={64} height={20} variant="rect" className="rounded-full" />
                  </TableCell>
                </TableRow>
              ))}
            {state === "empty" && (
              <TableEmpty colSpan={3}>
                <div className="flex flex-col items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-surface text-icon-muted">
                    <Search className="size-5" />
                  </span>
                  <div>
                    <p className="font-medium text-fg">Ninguna materia coincide</p>
                    <p className="mt-0.5">Probá con otro nombre o quitá los filtros.</p>
                  </div>
                  <Button size="sm" variant="stroke" onClick={() => setState("data")}>
                    Quitar filtros
                  </Button>
                </div>
              </TableEmpty>
            )}
            {state === "data" &&
              rows.map((r) => (
                <TableRow key={r.codigo}>
                  <TableCell className="font-medium">{r.nombre}</TableCell>
                  <TableCell className="text-fg-muted">{r.docente}</TableCell>
                  <TableCell>
                    <Chip size="sm" status={r.estado}>
                      {label[r.estado]}
                    </Chip>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        {state === "loading" && <span className="sr-only">Cargando materias</span>}
      </div>
    </div>
  );
}
