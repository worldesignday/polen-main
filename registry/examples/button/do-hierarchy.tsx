import { Button } from "@/registry/ds/button";

export default function ButtonDoHierarchy() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button size="sm" variant="text">Cancelar</Button>
      <Button size="sm" variant="stroke">Guardar borrador</Button>
      <Button size="sm">Publicar</Button>
    </div>
  );
}
