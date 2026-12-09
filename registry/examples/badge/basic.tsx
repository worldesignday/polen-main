import { Badge } from "@/registry/ds/badge";

export default function BadgeBasic() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="fill">Nuevo</Badge>
      <Badge variant="tonal">Beca 50%</Badge>
      <Badge variant="stroke">Electiva</Badge>
    </div>
  );
}
