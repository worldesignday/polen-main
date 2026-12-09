import { Input } from "@/registry/ds/input";

export default function InputSizes() {
  return (
    <div className="flex w-80 flex-col gap-4">
      <Input size="sm" aria-label="Small" placeholder="Small · 32" />
      <Input size="md" aria-label="Medium" placeholder="Medium · 40" />
      <Input size="lg" aria-label="Large" placeholder="Large · 48" />
    </div>
  );
}
