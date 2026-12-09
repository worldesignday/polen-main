import { Select } from "@/registry/ds/select";

const sedes = [
  { label: "Campus Norte", value: "norte" },
  { label: "Campus Centro", value: "centro" },
  { label: "Campus Sur", value: "sur" },
  { label: "Virtual", value: "virtual" },
];

export default function SelectBasic() {
  return (
    <div className="w-72">
      <Select label="Sede" options={sedes} placeholder="Elegí una sede" hint="Podés cursar materias en otra sede." />
    </div>
  );
}
