import { Select } from "@/registry/ds/select";
import { define, jsx } from "./types";

const sedes = [
  { label: "Campus Norte", value: "norte" },
  { label: "Campus Centro", value: "centro" },
  { label: "Campus Sur", value: "sur" },
  { label: "Virtual", value: "virtual" },
];

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    label: { type: "text", default: "Sede" },
    placeholder: { type: "text", default: "Elegí una sede" },
    hint: { type: "text", default: "Podés cursar materias en otra sede.", label: "Ayuda" },
    error: { type: "text", default: "", label: "Error" },
    multiple: { type: "boolean", default: false, label: "Múltiple" },
    required: { type: "boolean", default: false },
    disabled: { type: "boolean", default: false },
  },
  render: (v) => {
    const common = { size: v.size as never, label: v.label, options: sedes, placeholder: v.placeholder, hint: v.hint || undefined, error: v.error || undefined, required: v.required, disabled: v.disabled };
    return <div className="w-72">{v.multiple ? <Select key="m" multiple {...common} /> : <Select key="s" {...common} />}</div>;
  },
  snippet: (v) =>
    jsx(
      "Select",
      { size: v.size, label: v.label, options: "{sedes}", placeholder: v.placeholder, hint: v.hint, error: v.error, multiple: v.multiple, required: v.required, disabled: v.disabled },
      { size: "md" },
    ),
});
