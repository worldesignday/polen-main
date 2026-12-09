import { Chip } from "@/registry/ds/badge";

export default function ChipStatus() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Chip status="success">Activo</Chip>
      <Chip status="warning">Pendiente</Chip>
      <Chip status="danger">Rechazado</Chip>
    </div>
  );
}
