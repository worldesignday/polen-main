import { Stepper } from "@/registry/ds/stepper";

const steps = [
  { label: "Datos personales", description: "Nombre y documento" },
  { label: "Carrera", description: "Plan y sede" },
  { label: "Documentación", description: "Título y foto" },
  { label: "Confirmación" },
];

export default function StepperBasic() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-10">
      <Stepper steps={steps} current={2} label="Inscripción" />
      <div className="max-w-xs">
        <Stepper steps={steps} current={1} orientation="vertical" size="sm" label="Inscripción, vertical" />
      </div>
    </div>
  );
}
