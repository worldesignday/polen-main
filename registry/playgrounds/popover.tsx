import { Button } from "@/registry/ds/button";
import { Checkbox } from "@/registry/ds/checkbox";
import { Popover, PopoverClose } from "@/registry/ds/popover";
import { block, define } from "./types";

export default define({
  controls: {
    side: { type: "select", options: ["top", "right", "bottom", "left"], default: "bottom", label: "Lado" },
    align: { type: "select", options: ["start", "center", "end"], default: "center", label: "Alineación" },
    size: { type: "select", options: ["md", "lg"], default: "md" },
    title: { type: "text", default: "Filtrar materias" },
    description: { type: "text", default: "Se aplica a la lista de abajo.", label: "Descripción" },
    closable: { type: "boolean", default: true, label: "Con ✕" },
  },
  render: (v) => (
    <Popover trigger={<Button variant="stroke">Filtrar</Button>} title={v.title || undefined} description={v.description || undefined} side={v.side as never} align={v.align as never} size={v.size as never} closable={v.closable}>
      <div className="flex flex-col gap-3">
        <Checkbox size="sm" defaultChecked label="Con cupo disponible" />
        <Checkbox size="sm" label="Solo electivas" />
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <PopoverClose>
          <Button size="sm">Aplicar</Button>
        </PopoverClose>
      </div>
    </Popover>
  ),
  snippet: (v) =>
    block(
      "Popover",
      { trigger: '{<Button variant="stroke">Filtrar</Button>}', title: v.title, description: v.description, side: v.side, align: v.align, size: v.size, closable: v.closable },
      { side: "bottom", align: "center", size: "md" },
      ['<Checkbox size="sm" label="Con cupo disponible" />', '<PopoverClose>\n  <Button size="sm">Aplicar</Button>\n</PopoverClose>'],
    ),
});
