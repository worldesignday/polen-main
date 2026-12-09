import { Alert } from "@/registry/ds/alert";

export default function AlertVariants() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Alert color="warning" variant="subtle" title="Subtle">El default. Informa sin competir con la página.</Alert>
      <Alert color="warning" variant="outline" title="Outline">Sobre fondos de color o cuando hay varios alerts juntos.</Alert>
      <Alert color="warning" variant="solid" title="Solid">Máximo énfasis. Uno por pantalla, para lo que no puede pasarse por alto.</Alert>
    </div>
  );
}
