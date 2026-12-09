import { Slider } from "@/registry/ds/slider";
import { define, jsx } from "./types";

const formats = {
  none: { fn: undefined, snippet: undefined },
  "%": { fn: (n: number) => `${n}%`, snippet: "{(v) => `${v}%`}" },
  $: { fn: (n: number) => `$ ${n.toLocaleString("es-AR")}`, snippet: '{(v) => `$ ${v.toLocaleString("es-AR")}`}' },
} as const;

export default define({
  controls: {
    label: { type: "text", default: "Cuota mensual" },
    format: { type: "select", options: ["none", "%", "$"], default: "none", label: "Formato" },
    step: { type: "select", options: ["1", "5", "10"], default: "1", label: "Paso" },
    range: { type: "boolean", default: false, label: "Rango" },
    showValue: { type: "boolean", default: true, label: "Mostrar valor" },
    disabled: { type: "boolean", default: false },
  },
  render: (v) => (
    <div className="w-80">
      <Slider
        key={`${v.range}-${v.step}`}
        label={v.label || undefined}
        aria-label={v.label ? undefined : "Valor"}
        defaultValue={v.range ? [20, 80] : 40}
        step={Number(v.step)}
        showValue={v.showValue}
        format={formats[v.format as keyof typeof formats].fn}
        disabled={v.disabled}
      />
    </div>
  ),
  snippet: (v) =>
    jsx(
      "Slider",
      {
        label: v.label,
        defaultValue: v.range ? "{[20, 80]}" : "{40}",
        step: v.step === "1" ? undefined : `{${v.step}}`,
        showValue: v.showValue,
        format: formats[v.format as keyof typeof formats].snippet,
        disabled: v.disabled,
      },
      {},
    ),
});
