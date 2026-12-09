import { Alert } from "@/registry/ds/alert";

export default function AlertDoSpecific() {
  return (
    <Alert size="sm" color="danger" title="El archivo supera los 10 MB">
      Comprimilo o subí una versión más liviana.
    </Alert>
  );
}
