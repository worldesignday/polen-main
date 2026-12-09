import { Switch } from "@/registry/ds/switch";

export default function SwitchSupporting() {
  return (
    <div className="flex flex-col gap-4">
      <Switch defaultChecked label="Modo enfoque" supporting="Silencia los avisos mientras rendís un examen." />
      <Switch label="Perfil público" supporting="Otros estudiantes pueden ver tu nombre y carrera." />
      <Switch disabled label="Verificación en dos pasos" supporting="La administra tu institución." />
    </div>
  );
}
