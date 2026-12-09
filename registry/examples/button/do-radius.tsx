import { Button } from "@/registry/ds/button";

export default function ButtonDoRadius() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="stroke" radius="semi">Atrás</Button>
      <Button radius="semi">Continuar</Button>
    </div>
  );
}
