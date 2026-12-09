import { Radio, RadioGroup } from "@/registry/ds/radio";

export default function RadioBasic() {
  return (
    <RadioGroup label="Modalidad" defaultValue="presencial">
      <Radio value="presencial" label="Presencial" />
      <Radio value="virtual" label="Virtual" />
      <Radio value="hibrida" label="Híbrida" />
    </RadioGroup>
  );
}
