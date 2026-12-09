"use client";

import { useState } from "react";
import { Pagination } from "@/registry/ds/pagination";

export default function PaginationShapes() {
  const [page, setPage] = useState(2);
  return (
    <div className="flex flex-col items-center gap-5">
      <Pagination label="Paginación chica" size="sm" page={page} count={5} onPageChange={setPage} />
      <Pagination label="Paginación circular" shape="circle" page={page} count={5} onPageChange={setPage} />
    </div>
  );
}
