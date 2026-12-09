import { Checkbox } from "@/registry/ds/checkbox";

export default function CheckboxStates() {
  return (
    <div className="grid grid-cols-2 gap-x-10 gap-y-4 sm:grid-cols-3">
      <Checkbox label="Sin marcar" />
      <Checkbox defaultChecked label="Marcado" />
      <Checkbox indeterminate label="Indeterminado" />
      <Checkbox disabled label="Deshabilitado" />
      <Checkbox disabled defaultChecked label="Marcado, deshabilitado" />
      <Checkbox disabled indeterminate label="Indeterminado, deshabilitado" />
    </div>
  );
}
