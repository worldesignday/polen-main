import { Input } from "@/registry/ds/input";
import { Search } from "@/registry/ds/icons";

export default function InputIcons() {
  return (
    <div className="w-80">
      <Input aria-label="Buscar materias" type="search" placeholder="Buscar materias…" iconLeft={<Search />} />
    </div>
  );
}
