import { Button } from "@/registry/ds/button";
import { Search } from "@/registry/ds/icons";
import { Tooltip, TooltipProvider } from "@/registry/ds/tooltip";

export default function TooltipBasic() {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap items-center gap-6">
        <Tooltip content="Buscar materias">
          <Button variant="stroke" iconOnly={<Search />} aria-label="Buscar materias" />
        </Tooltip>
        <Tooltip side="bottom" content="Cupos limitados" description="Quedan 4 lugares en la comisión de la mañana.">
          <Button variant="tonal">Inscribirme</Button>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
