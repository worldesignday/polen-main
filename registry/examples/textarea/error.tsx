import { Textarea } from "@/registry/ds/input";

export default function TextareaError() {
  return (
    <div className="w-96">
      <Textarea size="sm" label="Comentario" required defaultValue="ok" error="Escribí al menos 20 caracteres para que podamos ayudarte." />
    </div>
  );
}
