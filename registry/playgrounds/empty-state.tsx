import { Button } from "@/registry/ds/button";
import { EmptyState } from "@/registry/ds/empty-state";
import { Plus, Search } from "@/registry/ds/icons";
import { define, jsx } from "./types";

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md"], default: "md" },
    actions: { type: "select", options: ["none", "primary", "both"], default: "both", label: "Acciones" },
    title: { type: "text", default: "No encontramos materias con ese nombre" },
    description: { type: "text", default: "Probá con otra palabra, o quitá los filtros de carrera y semestre.", label: "Descripción" },
    icon: { type: "boolean", default: true, label: "Icono" },
  },
  render: (v) => (
    <div className="w-full max-w-xl rounded-2xl border border-border bg-bg">
      <EmptyState
        size={v.size as never}
        icon={v.icon ? <Search /> : undefined}
        title={v.title}
        description={v.description || undefined}
        actions={
          v.actions === "none" ? undefined : (
            <>
              {v.actions === "both" && <Button variant="stroke">Quitar filtros</Button>}
              <Button iconLeft={<Plus />}>Proponer una materia</Button>
            </>
          )
        }
      />
    </div>
  ),
  snippet: (v) => {
    const actions =
      v.actions === "none"
        ? undefined
        : v.actions === "both"
          ? '{<><Button variant="stroke">Quitar filtros</Button><Button iconLeft={<Plus />}>Proponer una materia</Button></>}'
          : "{<Button iconLeft={<Plus />}>Proponer una materia</Button>}";
    return jsx("EmptyState", { size: v.size, icon: v.icon ? "{<Search />}" : undefined, title: v.title, description: v.description, actions }, { size: "md" });
  },
});
