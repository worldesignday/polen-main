// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1365-3227
// source=registry/ds/pagination.tsx
// component=Pagination
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { sm: "sm", md: "md" });
// Results reemplaza los números por un resumen: en código, pasar `summary`
const summary = instance.getEnum("Content", { Numbers: false, Results: true });

export default {
  example: figma.code`<Pagination variant="prev-next" page={page} count={count} onPageChange={setPage}${size !== "md" ? ` size="${size}"` : ""}${summary ? ' summary="1–10 de 97 resultados"' : ""} />`,
  imports: ['import { Pagination } from "@/components/ds/pagination"'],
  id: "pagination-prev-next",
  metadata: { nestable: false },
};
