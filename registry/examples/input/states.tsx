import { Input } from "@/registry/ds/input";

export default function InputStates() {
  return (
    <div className="grid w-full max-w-xl gap-5 sm:grid-cols-2">
      <Input label="Vacío" placeholder="Placeholder" />
      <Input label="Con valor" defaultValue="Ingeniería Civil" />
      <Input label="Requerido" required placeholder="Obligatorio" />
      <Input label="Con error" defaultValue="juan@" error="Revisá el formato: falta el dominio." />
      <Input label="Deshabilitado" disabled defaultValue="No editable" />
      <Input label="Solo lectura" readOnly defaultValue="2026-1" />
    </div>
  );
}
