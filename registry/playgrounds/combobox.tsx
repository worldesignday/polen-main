import { Combobox } from "@/registry/ds/combobox";
import { define, jsx } from "./types";

const carreras = ["Administración", "Arquitectura", "Biología", "Ciencia de Datos", "Comunicación", "Derecho", "Diseño Gráfico", "Economía", "Ingeniería Civil", "Ingeniería en Sistemas", "Medicina", "Psicología"].map((c) => ({
  label: c,
  value: c.toLowerCase().replace(/\s+/g, "-"),
}));

export default define({
  controls: {
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    label: { type: "text", default: "Carrera" },
    placeholder: { type: "text", default: "Escribí para buscar…" },
    hint: { type: "text", default: "12 carreras. Escribí las primeras letras.", label: "Ayuda" },
    error: { type: "text", default: "", label: "Error" },
    multiple: { type: "boolean", default: false, label: "Múltiple" },
    required: { type: "boolean", default: false },
    disabled: { type: "boolean", default: false },
  },
  render: (v) => {
    const common = { size: v.size as never, label: v.label, options: carreras, placeholder: v.placeholder, hint: v.hint || undefined, error: v.error || undefined, required: v.required, disabled: v.disabled };
    return <div className="w-80">{v.multiple ? <Combobox key="m" multiple {...common} /> : <Combobox key="s" {...common} />}</div>;
  },
  snippet: (v) =>
    jsx(
      "Combobox",
      { size: v.size, label: v.label, options: "{carreras}", placeholder: v.placeholder, hint: v.hint, error: v.error, multiple: v.multiple, required: v.required, disabled: v.disabled },
      { size: "md" },
    ),
});
