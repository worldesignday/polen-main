import { Button } from "@/registry/ds/button";

export default function ButtonFullWidth() {
  return (
    <div className="flex w-72 flex-col gap-3">
      <Button fullWidth size="lg">
        Crear cuenta
      </Button>
      <Button fullWidth size="lg" variant="stroke">
        Ya tengo cuenta
      </Button>
    </div>
  );
}
