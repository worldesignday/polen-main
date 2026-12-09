import { Alert } from "@/registry/ds/alert";

export default function AlertSizes() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Alert size="sm" color="info" title="Small">Dentro de cards, formularios y paneles.</Alert>
      <Alert size="md" color="info" title="Medium">El default, en el flujo de la página.</Alert>
      <Alert size="lg" color="info" title="Large">Encabezando una página o un estado vacío.</Alert>
    </div>
  );
}
