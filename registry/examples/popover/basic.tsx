import { Button } from "@/registry/ds/button";
import { Checkbox } from "@/registry/ds/checkbox";
import { Popover, PopoverClose } from "@/registry/ds/popover";

export default function PopoverBasic() {
  return (
    <Popover trigger={<Button variant="stroke">Filtrar</Button>} title="Filtrar materias" description="Se aplica a la lista de abajo." closable>
      <div className="flex flex-col gap-3">
        <Checkbox size="sm" defaultChecked label="Con cupo disponible" />
        <Checkbox size="sm" label="Solo electivas" />
        <Checkbox size="sm" label="Modalidad virtual" />
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <PopoverClose>
          <Button size="sm" variant="text">Limpiar</Button>
        </PopoverClose>
        <PopoverClose>
          <Button size="sm">Aplicar</Button>
        </PopoverClose>
      </div>
    </Popover>
  );
}
