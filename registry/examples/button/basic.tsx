import { Button } from "@/registry/ds/button";
import { ArrowUpRight } from "@/registry/ds/icons";

export default function ButtonBasic() {
  return (
    <Button iconMode="pill" iconRight={<ArrowUpRight />}>
      Inscribirme
    </Button>
  );
}
