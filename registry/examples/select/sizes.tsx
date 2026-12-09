import { Select } from "@/registry/ds/select";

const options = [
  { label: "Mañana", value: "m" },
  { label: "Tarde", value: "t" },
  { label: "Noche", value: "n" },
];

export default function SelectSizes() {
  return (
    <div className="flex w-72 flex-col gap-4">
      <Select size="sm" aria-label="Jornada, small" options={options} placeholder="Small · 32" />
      <Select size="md" aria-label="Jornada, medium" options={options} placeholder="Medium · 40" />
      <Select size="lg" aria-label="Jornada, large" options={options} placeholder="Large · 48" />
    </div>
  );
}
