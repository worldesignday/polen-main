import { Checkbox } from "@/registry/ds/checkbox";
import { define, jsx } from "./types";

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    label: { type: "text", default: "Acepto los términos y condiciones" },
    supporting: { type: "text", default: "", label: "Apoyo" },
    checked: { type: "boolean", default: true, label: "Marcado" },
    indeterminate: { type: "boolean", default: false, label: "Indeterminado" },
    disabled: { type: "boolean", default: false },
  },
  render: (v) => (
    <Checkbox
      key={`${v.checked}-${v.indeterminate}`}
      size={v.size as never}
      label={v.label}
      supporting={v.supporting || undefined}
      defaultChecked={v.checked}
      indeterminate={v.indeterminate}
      disabled={v.disabled}
    />
  ),
  snippet: (v) =>
    jsx("Checkbox", { size: v.size, label: v.label, supporting: v.supporting, defaultChecked: v.checked, indeterminate: v.indeterminate, disabled: v.disabled }, { size: "md" }),
});
