import { Badge } from "@/registry/ds/badge";
import { ArrowUpRight, Close } from "@/registry/ds/icons";

export default function BadgeSizes() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Badge size="sm">Small</Badge>
        <Badge size="md">Medium</Badge>
        <Badge size="lg">Large</Badge>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Badge radius="semi">Semi</Badge>
        <Badge radius="semi" iconRight={<ArrowUpRight />}>Con icono</Badge>
        <Badge radius="semi" iconOnly={<Close />} aria-label="Rechazado" />
        <Badge iconOnly={<Close />} aria-label="Rechazado" />
      </div>
    </div>
  );
}
