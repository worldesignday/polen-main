import { BadgeGroup } from "@/registry/ds/badge";
import { ArrowUpRight } from "@/registry/ds/icons";

export default function BadgeGroupExample() {
  return (
    <div className="flex flex-col items-center gap-4">
      <BadgeGroup badge="Nuevo" href="#" iconRight={<ArrowUpRight />}>Inscripciones abiertas para 2027</BadgeGroup>
      <BadgeGroup badge="Beta" variant="stroke" position="right" size="sm" radius="semi">Campus virtual renovado</BadgeGroup>
    </div>
  );
}
