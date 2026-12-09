import { Textarea } from "@/registry/ds/input";

export default function TextareaBasic() {
  return (
    <div className="w-96">
      <Textarea label="Motivo de la solicitud" placeholder="Contanos brevemente…" hint="Máximo 500 caracteres." />
    </div>
  );
}
