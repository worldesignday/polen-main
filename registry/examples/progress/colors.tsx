import { Progress } from "@/registry/ds/progress";

export default function ProgressColors() {
  return (
    <div className="flex w-72 flex-col gap-5">
      <Progress value={100} color="success" label="Documentación" showValue />
      <Progress value={82} color="warning" label="Cupo de la comisión" showValue />
      <Progress value={96} color="danger" label="Almacenamiento" showValue />
    </div>
  );
}
