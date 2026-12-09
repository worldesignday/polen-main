import { Button } from "@/registry/ds/button";

export default function ButtonDontHierarchy() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button size="sm">Cancelar</Button>
      <Button size="sm">Guardar borrador</Button>
      <Button size="sm">Publicar</Button>
    </div>
  );
}
