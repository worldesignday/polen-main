import { Alert } from "@/registry/ds/alert";

export default function AlertBasic() {
  return (
    <div className="w-full max-w-lg">
      <Alert color="success" title="Inscripción confirmada">
        Ya podés ver tus materias en el calendario.
      </Alert>
    </div>
  );
}
