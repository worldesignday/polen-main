import { InputCode } from "@/registry/ds/input-code";
import { define, jsx } from "./types";

export default define({
  controls: {
    length: { type: "select", options: ["4", "6"], default: "6", label: "Celdas" },
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    label: { type: "text", default: "Código de verificación" },
    hint: { type: "text", default: "Te lo enviamos por SMS.", label: "Ayuda" },
    error: { type: "text", default: "", label: "Error" },
    required: { type: "boolean", default: false },
    disabled: { type: "boolean", default: false },
  },
  render: (v) => (
    <InputCode key={v.length} length={Number(v.length) as 4 | 6} size={v.size as never} label={v.label} hint={v.hint || undefined} error={v.error || undefined} required={v.required} disabled={v.disabled} />
  ),
  snippet: (v) =>
    jsx("InputCode", { length: `{${v.length}}`, size: v.size, label: v.label, hint: v.hint, error: v.error, required: v.required, disabled: v.disabled }, { length: "{6}", size: "md" }),
});
