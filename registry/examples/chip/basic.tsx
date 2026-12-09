import { Chip } from "@/registry/ds/badge";
import { ArrowUpRight } from "@/registry/ds/icons";

export default function ChipBasic() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Chip href="#" iconRight={<ArrowUpRight />}>Ingeniería</Chip>
      <Chip href="#" iconRight={<ArrowUpRight />}>Diseño</Chip>
      <Chip href="#" radius="semi">Ver todas</Chip>
    </div>
  );
}
