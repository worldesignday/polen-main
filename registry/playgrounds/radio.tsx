import { Radio, RadioGroup } from "@/registry/ds/radio";
import { block, define, jsx } from "./types";

const turnos = [
  { value: "manana", label: "Mañana", supporting: "8:00 a 12:00" },
  { value: "tarde", label: "Tarde", supporting: "14:00 a 18:00" },
  { value: "noche", label: "Noche", supporting: "19:00 a 23:00" },
];

export default define({
  controls: {
    label: { type: "text", default: "Turno", label: "Título del grupo" },
    orientation: { type: "select", options: ["vertical", "horizontal"], default: "vertical", label: "Orientación" },
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    supporting: { type: "boolean", default: false, label: "Línea de apoyo" },
    disabled: { type: "boolean", default: false },
  },
  render: (v) => (
    <RadioGroup label={v.label || undefined} aria-label={v.label ? undefined : "Turno"} orientation={v.orientation as never} defaultValue="manana" disabled={v.disabled}>
      {turnos.map((t) => (
        <Radio key={t.value} value={t.value} size={v.size as never} label={t.label} supporting={v.supporting ? t.supporting : undefined} />
      ))}
    </RadioGroup>
  ),
  snippet: (v) =>
    block(
      "RadioGroup",
      { label: v.label, orientation: v.orientation, defaultValue: "manana", disabled: v.disabled },
      { orientation: "vertical" },
      turnos.map((t) => jsx("Radio", { value: t.value, size: v.size, label: t.label, supporting: v.supporting ? t.supporting : undefined }, { size: "md" })),
    ),
});
