import { InputCode } from "@/registry/ds/input-code";

export default function InputCodeError() {
  return <InputCode size="sm" label="Código de verificación" defaultValue="482913" error="El código no coincide. Revisalo o pedí uno nuevo." />;
}
