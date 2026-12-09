import { Radio, RadioGroup } from "@/registry/ds/radio";

export default function RadioSupporting() {
  return (
    <RadioGroup label="Plan de pago" defaultValue="mensual">
      <Radio value="mensual" label="Mensual" supporting="10 cuotas sin interés." />
      <Radio value="semestral" label="Semestral" supporting="5% de descuento sobre el total." />
      <Radio value="anual" label="Anual" supporting="No disponible para tu programa." disabled />
    </RadioGroup>
  );
}
