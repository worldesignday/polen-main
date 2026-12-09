import { Button } from "@/registry/ds/button";

export default function ButtonRadius() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button radius="full">Full — marketing</Button>
      <Button radius="semi">Semi — institucional</Button>
    </div>
  );
}
