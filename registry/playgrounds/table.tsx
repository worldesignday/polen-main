import { useState } from "react";
import { Chip } from "@/registry/ds/badge";
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "@/registry/ds/table";
import { block, define, jsx } from "./types";

const rows = [
  { codigo: "MAT101", nombre: "Cálculo I", docente: "Julia Arce", cupo: 12, estado: "success" as const },
  { codigo: "FIS101", nombre: "Física I", docente: "Martín Ferro", cupo: 3, estado: "warning" as const },
  { codigo: "PRG101", nombre: "Programación", docente: "Lucía Paz", cupo: 0, estado: "danger" as const },
];
const estado = { success: "Con cupo", warning: "Últimos", danger: "Completa" };

function Demo({ size, sortable, selected, empty, chips }: { size: string; sortable: boolean; selected: boolean; empty: boolean; chips: boolean }) {
  const [sort, setSort] = useState<"asc" | "desc">("asc");
  const sorted = [...rows].sort((a, b) => (sort === "asc" ? a.cupo - b.cupo : b.cupo - a.cupo));
  return (
    <Table size={size as never}>
      <TableHead>
        <TableRow>
          <TableHeader>Código</TableHeader>
          <TableHeader>Materia</TableHeader>
          <TableHeader>Docente</TableHeader>
          <TableHeader align="right" sort={sortable ? sort : undefined} onSort={sortable ? () => setSort(sort === "asc" ? "desc" : "asc") : undefined}>
            Cupo
          </TableHeader>
          <TableHeader>Estado</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        {empty ? (
          <TableEmpty colSpan={5}>No hay materias para este filtro.</TableEmpty>
        ) : (
          sorted.map((r, i) => (
            <TableRow key={r.codigo} selected={selected && i === 0}>
              <TableCell className="font-mono text-xs text-fg-muted">{r.codigo}</TableCell>
              <TableCell className="font-medium">{r.nombre}</TableCell>
              <TableCell className="text-fg-muted">{r.docente}</TableCell>
              <TableCell numeric>{r.cupo}</TableCell>
              <TableCell>
                {chips ? (
                  <Chip size="sm" status={r.estado}>
                    {estado[r.estado]}
                  </Chip>
                ) : (
                  estado[r.estado]
                )}
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md"], default: "md" },
    sortable: { type: "boolean", default: true, label: "Ordenable" },
    selected: { type: "boolean", default: false, label: "Fila seleccionada" },
    chips: { type: "boolean", default: true, label: "Estado como Chip" },
    empty: { type: "boolean", default: false, label: "Vacía" },
  },
  render: (v) => (
    <div className="w-full max-w-2xl">
      <Demo size={v.size} sortable={v.sortable} selected={v.selected} empty={v.empty} chips={v.chips} />
    </div>
  ),
  snippet: (v) =>
    block("Table", { size: v.size }, { size: "md" }, [
      block("TableHead", {}, {}, [
        block("TableRow", {}, {}, [
          "<TableHeader>Código</TableHeader>",
          "<TableHeader>Materia</TableHeader>",
          jsx("TableHeader", { align: "right", sort: v.sortable ? "{sort}" : undefined, onSort: v.sortable ? "{toggleSort}" : undefined }, {}, "Cupo"),
          "<TableHeader>Estado</TableHeader>",
        ]),
      ]),
      block(
        "TableBody",
        {},
        {},
        v.empty
          ? ["<TableEmpty colSpan={4}>No hay materias para este filtro.</TableEmpty>"]
          : [
              "{rows.map((r) => (",
              `  ${block("TableRow", { key: "{r.codigo}", selected: v.selected ? "{r.selected}" : undefined }, {}, [
                "<TableCell>{r.codigo}</TableCell>",
                "<TableCell>{r.nombre}</TableCell>",
                "<TableCell numeric>{r.cupo}</TableCell>",
                v.chips ? '<TableCell><Chip size="sm" status={r.estado}>{r.label}</Chip></TableCell>' : "<TableCell>{r.label}</TableCell>",
              ]).replace(/\n/g, "\n  ")}`,
              "))}",
            ],
      ),
    ]),
});
