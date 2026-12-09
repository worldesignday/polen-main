import { Input } from "@/registry/ds/input";

export default function InputDoLabel() {
  return (
    <div className="w-full max-w-60">
      <Input size="sm" label="Teléfono" placeholder="11 5555 1234" hint="Solo números, sin el 15." />
    </div>
  );
}
