import { Textarea } from "@/registry/ds/input";
import { define, jsx } from "./types";

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    label: { type: "text", default: "Motivo de la solicitud" },
    placeholder: { type: "text", default: "Contanos brevemente por qué…" },
    hint: { type: "text", default: "Máximo 500 caracteres.", label: "Ayuda" },
    error: { type: "text", default: "", label: "Error" },
    required: { type: "boolean", default: false },
    disabled: { type: "boolean", default: false },
  },
  render: (v) => (
    <div className="w-80">
      <Textarea size={v.size as never} label={v.label} placeholder={v.placeholder} hint={v.hint || undefined} error={v.error || undefined} required={v.required} disabled={v.disabled} />
    </div>
  ),
  snippet: (v) => jsx("Textarea", { size: v.size, label: v.label, placeholder: v.placeholder, hint: v.hint, error: v.error, required: v.required, disabled: v.disabled }, { size: "md" }),
});
