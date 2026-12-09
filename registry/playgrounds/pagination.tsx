import { useState } from "react";
import { Pagination } from "@/registry/ds/pagination";
import { define, jsx } from "./types";

function Demo({ variant, size, shape, count, siblings, summary }: { variant: string; size: string; shape: string; count: number; siblings: number; summary: boolean }) {
  const [page, setPage] = useState(3);
  const per = 10;
  return (
    <Pagination
      page={Math.min(page, count)}
      count={count}
      onPageChange={setPage}
      variant={variant as never}
      size={size as never}
      shape={shape as never}
      siblings={siblings}
      summary={summary ? `Mostrando ${(page - 1) * per + 1} a ${Math.min(page * per, count * per)} de ${count * per}` : undefined}
    />
  );
}

export default define({
  controls: {
    variant: { type: "select", options: ["numbered", "prev-next", "compact", "arrows"], default: "numbered" },
    size: { type: "select", options: ["sm", "md"], default: "md" },
    shape: { type: "select", options: ["square", "circle"], default: "square", label: "Forma" },
    count: { type: "select", options: ["5", "10", "25"], default: "10", label: "Páginas" },
    siblings: { type: "select", options: ["0", "1", "2"], default: "1", label: "Vecinas" },
    summary: { type: "boolean", default: false, label: "Resumen (prev-next)" },
  },
  render: (v) => (
    <div className="w-full max-w-xl">
      <Demo variant={v.variant} size={v.size} shape={v.shape} count={Number(v.count)} siblings={Number(v.siblings)} summary={v.summary} />
    </div>
  ),
  snippet: (v) =>
    `const [page, setPage] = useState(1);\n\n${jsx(
      "Pagination",
      {
        page: "{page}",
        count: `{${v.count}}`,
        onPageChange: "{setPage}",
        variant: v.variant,
        size: v.size,
        shape: v.shape,
        siblings: v.siblings === "1" ? undefined : `{${v.siblings}}`,
        summary: v.summary && v.variant === "prev-next" ? "{`Mostrando ${from} a ${to} de ${total}`}" : undefined,
      },
      { variant: "numbered", size: "md", shape: "square" },
    )}`,
});
