import { Alert } from "@/registry/ds/alert";

export default function AlertColors() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Alert size="sm" color="neutral" title="El sistema se actualiza el domingo a las 2:00." />
      <Alert size="sm" color="info" title="Hay nuevas electivas disponibles para tu plan." />
      <Alert size="sm" color="success" title="Guardamos tus cambios." />
      <Alert size="sm" color="warning" title="Tu inscripción vence en 3 días." />
      <Alert size="sm" color="danger" title="No pudimos procesar el pago." />
    </div>
  );
}
