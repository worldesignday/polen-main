import { NumberField } from "@/registry/ds/number-field";

/** El valor es un número; cómo se escribe lo decide `format` (Intl.NumberFormat): moneda, porcentaje, unidades o decimales */
export default function NumberFieldFormats() {
  return (
    <div className="grid w-full max-w-lg gap-5 sm:grid-cols-2">
      <NumberField label="Beca" defaultValue={0.5} min={0} max={1} step={0.05} format={{ style: "percent" }} hint="El valor interno es 0,5." />
      <NumberField label="Distancia a la sede" defaultValue={12} min={0} step={1} largeStep={10} format={{ style: "unit", unit: "kilometer" }} hint="Shift + flecha salta de a 10." />
      <NumberField label="Arancel" defaultValue={20500} min={0} step={500} format={{ style: "currency", currency: "ARS", maximumFractionDigits: 0 }} />
      <NumberField label="Nota" defaultValue={7.5} min={1} max={10} step={0.5} format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }} hint="De 1 a 10, con medios puntos." />
    </div>
  );
}
