import { Radio, RadioGroup } from "@/registry/ds/radio";

export default function RadioHorizontal() {
  return (
    <RadioGroup label="Jornada" orientation="horizontal" defaultValue="manana">
      <Radio value="manana" label="Mañana" />
      <Radio value="tarde" label="Tarde" />
      <Radio value="noche" label="Noche" />
    </RadioGroup>
  );
}
