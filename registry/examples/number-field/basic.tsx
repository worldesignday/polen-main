import { NumberField } from "@/registry/ds/number-field";

export default function NumberFieldBasic() {
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <NumberField label="Cantidad de cuotas" defaultValue={6} min={1} max={12} hint="Entre 1 y 12." className="max-w-48" />
      <NumberField label="Monto a pagar" defaultValue={99000} min={0} step={1000} largeStep={10000} format={{ style: "currency", currency: "ARS", maximumFractionDigits: 0 }} className="max-w-64" />
      <NumberField size="sm" label="Asientos" defaultValue={2} min={0} max={8} disabled className="max-w-40" />
    </div>
  );
}
