"use client";

import { useState } from "react";
import { Chip } from "@/registry/ds/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/ds/table";

const rows = [
  { codigo: "MAT101", nombre: "Cálculo I", docente: "Julia Arce", cupo: 12, estado: "success" as const },
  { codigo: "FIS101", nombre: "Física I", docente: "Martín Ferro", cupo: 3, estado: "warning" as const },
  { codigo: "PRG101", nombre: "Programación", docente: "Lucía Paz", cupo: 0, estado: "danger" as const },
];

export default function TableBasic() {
  const [sort, setSort] = useState<"asc" | "desc">("asc");
  const sorted = [...rows].sort((a, b) => (sort === "asc" ? a.cupo - b.cupo : b.cupo - a.cupo));
  return (
    <div className="w-full max-w-2xl">
      <Table>
        <TableHead>
          <TableRow>
            <TableHeader>Código</TableHeader>
            <TableHeader>Materia</TableHeader>
            <TableHeader>Docente</TableHeader>
            <TableHeader align="right" sort={sort} onSort={() => setSort(sort === "asc" ? "desc" : "asc")}>Cupo</TableHeader>
            <TableHeader>Estado</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {sorted.map((r) => (
            <TableRow key={r.codigo}>
              <TableCell className="font-mono text-xs text-fg-muted">{r.codigo}</TableCell>
              <TableCell className="font-medium">{r.nombre}</TableCell>
              <TableCell className="text-fg-muted">{r.docente}</TableCell>
              <TableCell numeric>{r.cupo}</TableCell>
              <TableCell>
                <Chip size="sm" status={r.estado}>{{ success: "Con cupo", warning: "Últimos", danger: "Completa" }[r.estado]}</Chip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
