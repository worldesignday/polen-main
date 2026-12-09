import { Select } from "@/registry/ds/select";

const intereses = [
  { label: "Deportes", value: "deportes" },
  { label: "Arte y cultura", value: "arte" },
  { label: "Voluntariado", value: "voluntariado" },
  { label: "Emprendimiento", value: "emprendimiento" },
  { label: "Investigación", value: "investigacion" },
];

export default function SelectMultiple() {
  return (
    <div className="w-72">
      <Select multiple label="Intereses" options={intereses} defaultValue={["arte"]} placeholder="Elegí uno o más" />
    </div>
  );
}
