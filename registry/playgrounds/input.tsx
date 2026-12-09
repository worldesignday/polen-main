import { Input } from "@/registry/ds/input";
import { Search } from "@/registry/ds/icons";
import { define, jsx } from "./types";

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    label: { type: "text", default: "Correo institucional" },
    placeholder: { type: "text", default: "nombre@universidad.edu" },
    hint: { type: "text", default: "Te enviamos ahí la confirmación.", label: "Ayuda" },
    error: { type: "text", default: "", label: "Error" },
    required: { type: "boolean", default: false },
    iconLeft: { type: "boolean", default: false, label: "Icono" },
    disabled: { type: "boolean", default: false },
  },
  render: (v) => (
    <div className="w-72">
      <Input size={v.size as never} label={v.label} placeholder={v.placeholder} hint={v.hint || undefined} error={v.error || undefined} required={v.required} disabled={v.disabled} iconLeft={v.iconLeft ? <Search /> : undefined} />
    </div>
  ),
  snippet: (v) =>
    jsx("Input", { size: v.size, label: v.label, placeholder: v.placeholder, hint: v.hint, error: v.error, required: v.required, iconLeft: v.iconLeft ? "{<Search />}" : undefined, disabled: v.disabled }, { size: "md" }),
});
