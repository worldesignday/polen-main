"use client";

import { useState } from "react";
import { Pagination } from "@/registry/ds/pagination";

export default function PaginationBasic() {
  const [page, setPage] = useState(6);
  return <Pagination page={page} count={20} onPageChange={setPage} />;
}
