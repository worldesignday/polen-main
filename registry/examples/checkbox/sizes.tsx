import { Checkbox } from "@/registry/ds/checkbox";

export default function CheckboxSizes() {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <Checkbox size="sm" defaultChecked label="Small" />
      <Checkbox size="md" defaultChecked label="Medium" />
      <Checkbox size="lg" defaultChecked label="Large" />
    </div>
  );
}
