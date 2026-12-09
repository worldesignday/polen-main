import { Select } from "@/registry/ds/select";

const options = [
  { label: "Primer semestre", value: "1" },
  { label: "Segundo semestre", value: "2" },
  { label: "Intensivo de verano", value: "3", disabled: true },
];

export default function SelectStates() {
  return (
    <div className="grid w-full max-w-xl gap-5 sm:grid-cols-2">
      <Select label="Vacío" options={options} />
      <Select label="Con valor" options={options} defaultValue="1" />
      <Select label="Con error" required options={options} error="Elegí un período para continuar." />
      <Select label="Deshabilitado" disabled options={options} defaultValue="2" />
    </div>
  );
}
