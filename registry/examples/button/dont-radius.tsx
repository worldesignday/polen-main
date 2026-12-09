import { Button } from "@/registry/ds/button";

export default function ButtonDontRadius() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="stroke" radius="semi">Atrás</Button>
      <Button radius="full" size="lg">Continuar</Button>
    </div>
  );
}
