import { Button } from "@/registry/ds/button";

export default function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="fill">Fill</Button>
      <Button variant="stroke">Stroke</Button>
      <Button variant="tonal">Tonal</Button>
      <Button variant="text">Text</Button>
    </div>
  );
}
