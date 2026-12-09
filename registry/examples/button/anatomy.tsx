import { Button } from "@/registry/ds/button";
import { ArrowUpRight, Plus } from "@/registry/ds/icons";

export default function ButtonAnatomy() {
  return (
    <Button size="xl" iconLeft={<Plus />} iconRight={<ArrowUpRight />}>
      Inscribirme
    </Button>
  );
}
