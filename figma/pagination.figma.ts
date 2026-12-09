// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1362-2204
// source=registry/ds/pagination.tsx
// component=Pagination
import figma from "figma";

const instance = figma.selectedInstance;

// page / count / onPageChange vienen del estado de la pantalla
const size = instance.getEnum("Size", { sm: "sm", md: "md" });
const shape = instance.getEnum("Shape", { Square: "square", Circle: "circle" });

export default {
  example: figma.code`<Pagination page={page} count={count} onPageChange={setPage}${size !== "md" ? ` size="${size}"` : ""}${shape !== "square" ? ` shape="${shape}"` : ""} />`,
  imports: ['import { Pagination } from "@/components/ds/pagination"'],
  id: "pagination",
  metadata: { nestable: false },
};
