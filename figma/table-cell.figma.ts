// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1616-1734
// source=registry/ds/table.tsx
// component=TableCell
import figma from "figma";

const instance = figma.selectedInstance;

const text = instance.getString("Text");
const sortable = instance.getBoolean("Show sort");
const type = instance.getEnum("Type", { Header: "header", Cell: "cell" });
const align = instance.getEnum("Align", { Left: "left", Right: "right" });
// Hover es automático; Selected se marca en la fila
const selected = instance.getEnum("State", { Default: false, Hover: false, Selected: true });

export default {
  example:
    type === "header"
      ? figma.code`<TableHeader${align === "right" ? ' align="right"' : ""}${sortable ? ' sort="none" onSort={() => {}}' : ""}>${text}</TableHeader>`
      : figma.code`<TableCell${align === "right" ? " numeric" : ""}>${text}</TableCell>${selected ? `
// fila seleccionada: <TableRow selected>` : ""}`,
  imports: ['import { TableCell, TableHeader } from "@/components/ds/table"'],
  id: "table-cell",
  metadata: { nestable: true },
};
