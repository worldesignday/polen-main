import { Radio, RadioGroup } from "@/registry/ds/radio";

export default function RadioSizes() {
  return (
    <RadioGroup aria-label="Tamaños" orientation="horizontal" defaultValue="md">
      <Radio size="sm" value="sm" label="Small" />
      <Radio size="md" value="md" label="Medium" />
      <Radio size="lg" value="lg" label="Large" />
    </RadioGroup>
  );
}
