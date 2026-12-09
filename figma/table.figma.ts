// url=https://www.figma.com/design/P8ZuaZ6g6uti5MdJitC4WH/FDS-Components?node-id=1616-1735
// source=registry/ds/table.tsx
// component=Table
import figma from "figma";

const instance = figma.selectedInstance;

// La tabla no tiene propiedades: los encabezados salen de las .Table cell de la fila de cabecera
const headers: unknown[] = [];
const cells: string[] = [];
for (const cell of instance.findLayers((n) => n.type === "INSTANCE" && n.name.startsWith("Header"))) {
  if (cell.type !== "INSTANCE") continue;
  const text = cell.getString("Text");
  const align = cell.getEnum("Align", { Left: "left", Right: "right" });
  const sortable = cell.getBoolean("Show sort");
  headers.push(figma.code`      <TableHeader${align === "right" ? ' align="right"' : ""}${sortable ? ' sort="none" onSort={() => {}}' : ""}>${text}</TableHeader>
`);
  cells.push(`      <TableCell${align === "right" ? " numeric" : ""}>…</TableCell>
`);
}
if (!headers.length) {
  headers.push(`      {/* <TableHeader>…</TableHeader> */}
`);
  cells.push(`      {/* <TableCell>…</TableCell> */}
`);
}

export default {
  example: figma.code`<Table>
  <TableHead>
    <TableRow>
${headers}    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
${cells.join("")}    </TableRow>
  </TableBody>
</Table>`,
  imports: ['import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ds/table"'],
  id: "table",
  metadata: { nestable: false },
};
