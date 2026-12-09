import { Button } from "@/registry/ds/button";
import { EmptyState } from "@/registry/ds/empty-state";
import { Plus, Search } from "@/registry/ds/icons";

export default function EmptyStateBasic() {
  return (
    <div className="w-full max-w-xl rounded-2xl border border-border">
      <EmptyState
        icon={<Search />}
        title="No encontramos materias con ese nombre"
        description="Probá con otra palabra, o quitá los filtros de carrera y semestre."
        actions={
          <>
            <Button variant="stroke">Quitar filtros</Button>
            <Button iconLeft={<Plus />}>Proponer una materia</Button>
          </>
        }
      />
    </div>
  );
}
