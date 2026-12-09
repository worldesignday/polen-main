"use client";

import { useState } from "react";
import { Pagination } from "@/registry/ds/pagination";

export default function PaginationPatterns() {
  const [page, setPage] = useState(1);
  const from = (page - 1) * 10 + 1;
  return (
    <div className="flex w-full max-w-xl flex-col gap-8">
      <Pagination label="Paginación con resumen" variant="prev-next" page={page} count={10} onPageChange={setPage} summary={`Mostrando ${from} a ${Math.min(from + 9, 97)} de 97 resultados`} />
      <div className="flex flex-wrap items-center justify-between gap-6">
        <Pagination label="Paginación compacta" variant="compact" size="sm" page={page} count={10} onPageChange={setPage} />
        <Pagination label="Paginación con flechas" variant="arrows" shape="circle" page={page} count={10} onPageChange={setPage} />
      </div>
    </div>
  );
}
