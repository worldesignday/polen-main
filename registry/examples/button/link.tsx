import { Button } from "@/registry/ds/button";
import { ArrowUpRight } from "@/registry/ds/icons";

export default function ButtonLink() {
  return (
    <Button
      href="https://www.figma.com"
      target="_blank"
      rel="noreferrer"
      variant="stroke"
      iconRight={<ArrowUpRight />}
    >
      Abrir en Figma
    </Button>
  );
}
