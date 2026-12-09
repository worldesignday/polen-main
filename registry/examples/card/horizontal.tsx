import { Chip } from "@/registry/ds/badge";
import { Button } from "@/registry/ds/button";
import { Card, CardBody, CardDescription, CardTitle } from "@/registry/ds/card";
import { Calendar } from "@/registry/ds/icons";

/** Horizontal: media a la izquierda desde 640 px, apilada en móvil. Para listas de resultados con imagen */
export default function CardHorizontal() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      {[
        { titulo: "Charla: IA en la universidad", fecha: "Jue 6 nov · 18:00 · Aula Magna", estado: "success" as const, label: "Inscripción abierta" },
        { titulo: "Taller de escritura académica", fecha: "Sáb 8 nov · 10:00 · Biblioteca", estado: "warning" as const, label: "Últimos lugares" },
      ].map((e) => (
        <Card key={e.titulo} padding="sm" className="sm:flex-row">
          <div className="h-28 shrink-0 bg-linear-to-br from-primary-subtle to-info-subtle sm:h-auto sm:w-36" aria-hidden />
          <CardBody className="justify-center">
            <div>
              <Chip size="sm" status={e.estado}>
                {e.label}
              </Chip>
            </div>
            <CardTitle as="h4">{e.titulo}</CardTitle>
            <CardDescription>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-4" />
                {e.fecha}
              </span>
            </CardDescription>
            <div className="mt-1">
              <Button size="sm" variant="tonal">
                Reservar lugar
              </Button>
            </div>
          </CardBody>
        </Card>
      ))}
    </div>
  );
}
