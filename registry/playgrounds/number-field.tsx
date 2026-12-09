import { NumberField } from "@/registry/ds/number-field";
import { define, jsx } from "./types";

const formats = {
  none: { value: 6, min: 1, max: 12, step: 1, format: undefined, snippet: undefined },
  moneda: { value: 99000, min: 0, max: undefined, step: 1000, format: { style: "currency", currency: "ARS", maximumFractionDigits: 0 }, snippet: '{{ style: "currency", currency: "ARS", maximumFractionDigits: 0 }}' },
  decimales: { value: 7.5, min: 0, max: 10, step: 0.5, format: { minimumFractionDigits: 1, maximumFractionDigits: 1 }, snippet: "{{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}" },
} as const;

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    format: { type: "select", options: ["none", "moneda", "decimales"], default: "none", label: "Formato" },
    label: { type: "text", default: "Cantidad de cuotas" },
    hint: { type: "text", default: "", label: "Ayuda" },
    error: { type: "text", default: "", label: "Error" },
    required: { type: "boolean", default: false },
    disabled: { type: "boolean", default: false },
  },
  render: (v) => {
    const f = formats[v.format as keyof typeof formats];
    return (
      <div className="w-64">
        <NumberField
          key={v.format}
          size={v.size as never}
          label={v.label}
          hint={v.hint || undefined}
          error={v.error || undefined}
          defaultValue={f.value}
          min={f.min}
          max={f.max}
          step={f.step}
          format={f.format}
          required={v.required}
          disabled={v.disabled}
        />
      </div>
    );
  },
  snippet: (v) => {
    const f = formats[v.format as keyof typeof formats];
    return jsx(
      "NumberField",
      {
        size: v.size,
        label: v.label,
        hint: v.hint,
        error: v.error,
        defaultValue: `{${f.value}}`,
        min: `{${f.min}}`,
        max: f.max === undefined ? undefined : `{${f.max}}`,
        step: f.step === 1 ? undefined : `{${f.step}}`,
        format: f.snippet,
        required: v.required,
        disabled: v.disabled,
      },
      { size: "md" },
    );
  },
});
