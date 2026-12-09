import { Input } from "@/registry/ds/input";

export default function InputDontLabel() {
  return (
    <div className="w-full max-w-60">
      <Input size="sm" aria-label="Teléfono" placeholder="Teléfono (solo números, sin el 15)" />
    </div>
  );
}
