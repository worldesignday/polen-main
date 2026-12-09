import { Checkbox } from "@/registry/ds/checkbox";

export default function CheckboxSupporting() {
  return (
    <div className="flex flex-col gap-4">
      <Checkbox defaultChecked label="Novedades académicas" supporting="Fechas de inscripción, exámenes y cambios de horario." />
      <Checkbox label="Vida estudiantil" supporting="Eventos, deportes y actividades del campus." />
      <Checkbox disabled label="Avisos de facturación" supporting="Obligatorios para estudiantes activos." />
    </div>
  );
}
