import { Input } from "@/registry/ds/input";
import { Search } from "@/registry/ds/icons";

export default function InputAnatomy() {
  return (
    <div className="w-72">
      <Input size="lg" label="Carrera" required placeholder="Buscar carrera" iconLeft={<Search />} hint="Podés cambiarla después." />
    </div>
  );
}
