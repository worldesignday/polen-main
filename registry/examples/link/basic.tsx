import { Link } from "@/registry/ds/link";

export default function LinkBasic() {
  return (
    <div className="flex max-w-md flex-col gap-4 text-sm text-fg-muted">
      <p>
        Revisá el <Link href="#">plan de estudios</Link> antes de inscribirte, y si tenés dudas leé las{" "}
        <Link href="#" external>preguntas frecuentes</Link>.
      </p>
      <p>
        Para trámites, <Link href="#" variant="neutral">descargá el formulario</Link>.
      </p>
      <Link href="#" variant="standalone" external>Ver todas las carreras</Link>
    </div>
  );
}
