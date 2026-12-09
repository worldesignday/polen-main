import { Stepper } from "@/registry/ds/stepper";
import { define, jsx } from "./types";

const steps = [
  { label: "Datos personales", description: "Nombre y documento" },
  { label: "Carrera", description: "Plan y sede" },
  { label: "Documentación", description: "Título y foto" },
  { label: "Confirmación", description: "Revisá y enviá" },
];

export default define({
  controls: {
    orientation: { type: "select", options: ["horizontal", "vertical"], default: "horizontal", label: "Orientación" },
    size: { type: "select", options: ["sm", "md"], default: "md" },
    current: { type: "select", options: ["0", "1", "2", "3", "4"], default: "2", label: "Paso actual" },
    descriptions: { type: "boolean", default: true, label: "Descripciones" },
    clickable: { type: "boolean", default: false, label: "Completados clickeables" },
  },
  render: (v) => (
    <div className={v.orientation === "vertical" ? "max-w-xs" : "w-full max-w-2xl"}>
      <Stepper
        steps={steps.map((s, i) => ({ label: s.label, description: v.descriptions ? s.description : undefined, onClick: v.clickable && i < Number(v.current) ? () => {} : undefined }))}
        current={Number(v.current)}
        orientation={v.orientation as never}
        size={v.size as never}
        label="Inscripción"
      />
    </div>
  ),
  snippet: (v) => {
    const list = steps
      .map((s, i) => {
        const parts = [`label: "${s.label}"`, ...(v.descriptions ? [`description: "${s.description}"`] : []), ...(v.clickable && i < Number(v.current) ? [`onClick: () => go(${i})`] : [])];
        return `  { ${parts.join(", ")} },`;
      })
      .join("\n");
    return `const steps = [\n${list}\n];\n\n${jsx("Stepper", { steps: "{steps}", current: `{${v.current}}`, orientation: v.orientation, size: v.size, label: "Inscripción" }, { orientation: "horizontal", size: "md" })}`;
  },
});
