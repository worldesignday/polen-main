import { Button } from "@/registry/ds/button";
import { Input } from "@/registry/ds/input";

export default function InputAffixes() {
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <Input label="Sitio web" prefix="https://" placeholder="universidad.edu" />
      <Input label="Peso" suffix="kg" inputMode="decimal" placeholder="0" className="max-w-40" />
      <Input label="Enlace de invitación" defaultValue="polen.edu/i/4F9K2" readOnly action={<Button variant="text" size="sm">Copiar</Button>} />
      <Input label="Subdominio" radius="full" prefix="https://" suffix=".polen.edu" placeholder="mi-campus" />
    </div>
  );
}
