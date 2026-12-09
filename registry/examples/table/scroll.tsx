"use client";

import { useState } from "react";
import { Button } from "@/registry/ds/button";
import { ArrowUpRight, Close, DotsVertical, FileText } from "@/registry/ds/icons";
import { Menu, MenuItem, MenuSeparator } from "@/registry/ds/menu";
import { Pagination } from "@/registry/ds/pagination";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/ds/table";

const pagos = Array.from({ length: 23 }, (_, i) => {
  const mes = ["Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct"][i % 8];
  return { id: `2026-${String(i + 1).padStart(3, "0")}`, concepto: i % 4 === 0 ? "Matrícula" : `Cuota ${mes}`, fecha: `${10 + (i % 18)}/${String((i % 8) + 3).padStart(2, "0")}/2026`, importe: i % 4 === 0 ? 48000 : 20500 };
});
const porPagina = 8;
const pesos = (n: number) => `$ ${n.toLocaleString("es-AR")}`;

/** Muchas filas: encabezado fijo dentro de un alto máximo, columna numérica alineada, acciones en un Menu y paginación compacta */
export default function TableScroll() {
  const [page, setPage] = useState(1);
  const pages = Math.ceil(pagos.length / porPagina);
  const visible = pagos.slice((page - 1) * porPagina, page * porPagina);
  const total = visible.reduce((t, p) => t + p.importe, 0);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="max-h-72 overflow-y-auto rounded-xl [&>div]:rounded-none [&>div]:border-0">
        <Table size="sm" className="[&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:z-10 [&_thead_th]:bg-bg-subtle">
          <TableHead>
            <TableRow>
              <TableHeader>Comprobante</TableHeader>
              <TableHeader>Concepto</TableHeader>
              <TableHeader className="max-sm:hidden">Fecha</TableHeader>
              <TableHeader align="right">Importe</TableHeader>
              <TableHeader>
                <span className="sr-only">Acciones</span>
              </TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-mono text-xs text-fg-muted">{p.id}</TableCell>
                <TableCell className="font-medium">{p.concepto}</TableCell>
                <TableCell className="text-fg-muted max-sm:hidden">{p.fecha}</TableCell>
                <TableCell numeric>{pesos(p.importe)}</TableCell>
                <TableCell align="right">
                  <Menu align="end" trigger={<Button variant="text" size="sm" iconOnly={<DotsVertical />} aria-label={`Acciones de ${p.id}`} />}>
                    <MenuItem icon={<FileText />}>Descargar PDF</MenuItem>
                    <MenuItem icon={<ArrowUpRight />} href="#">
                      Ver detalle
                    </MenuItem>
                    <MenuSeparator />
                    <MenuItem icon={<Close />} destructive>
                      Anular
                    </MenuItem>
                  </Menu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-fg-muted">
        <span>
          {visible.length} de {pagos.length} · total de la página <span className="font-medium text-fg tabular-nums">{pesos(total)}</span>
        </span>
        <Pagination variant="compact" size="sm" page={page} count={pages} onPageChange={setPage} />
      </div>
    </div>
  );
}
