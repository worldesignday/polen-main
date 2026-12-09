import { Alert } from "@/registry/ds/alert";

export default function AlertDontVague() {
  return (
    <Alert size="sm" color="danger" title="Error">
      Ocurrió un error. Intentá nuevamente.
    </Alert>
  );
}
