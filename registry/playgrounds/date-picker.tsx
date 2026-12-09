import { DatePicker } from "@/registry/ds/date-picker";
import { define, jsx } from "./types";

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    label: { type: "text", default: "Fecha de nacimiento" },
    hint: { type: "text", default: "Como figura en tu documento.", label: "Ayuda" },
    error: { type: "text", default: "", label: "Error" },
    required: { type: "boolean", default: false },
    disabled: { type: "boolean", default: false },
  },
  render: (v) => (
    <div className="w-72">
      <DatePicker size={v.size as never} label={v.label} hint={v.hint || undefined} error={v.error || undefined} required={v.required} disabled={v.disabled} />
    </div>
  ),
  snippet: (v) => jsx("DatePicker", { size: v.size, label: v.label, hint: v.hint, error: v.error, required: v.required, disabled: v.disabled }, { size: "md" }),
});
