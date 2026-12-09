import { Chip } from "@/registry/ds/badge";
import { Card, CardBody } from "@/registry/ds/card";
import { Progress } from "@/registry/ds/progress";

const stats = [
  { label: "Alumnos activos", value: "12.480", delta: "+4,2 %", estado: "success" as const, nota: "vs. el cuatrimestre pasado" },
  { label: "Inscripciones hoy", value: "318", delta: "−12 %", estado: "danger" as const, nota: "vs. ayer" },
  { label: "Promedio general", value: "7,9", delta: "+0,1", estado: "success" as const, nota: "vs. 2025" },
];

/** KPIs: label arriba, número grande, variación con Chip de estado y nota. La última muestra un avance con Progress */
export default function CardStats() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s) => (
        <Card key={s.label} padding="sm">
          <CardBody className="gap-1">
            <p className="text-sm text-fg-muted">{s.label}</p>
            <p className="text-heading-sm font-semibold text-fg tabular-nums">{s.value}</p>
            <p className="flex items-center gap-2 text-xs text-fg-subtle">
              <Chip size="sm" status={s.estado}>
                {s.delta}
              </Chip>
              {s.nota}
            </p>
          </CardBody>
        </Card>
      ))}
      <Card padding="sm">
        <CardBody className="gap-1">
          <p className="text-sm text-fg-muted">Cupos cubiertos</p>
          <p className="text-heading-sm font-semibold text-fg tabular-nums">
            82 <span className="text-md font-normal text-fg-subtle">%</span>
          </p>
          <Progress value={82} size="sm" aria-label="Cupos cubiertos: 82 %" className="mt-1" />
        </CardBody>
      </Card>
    </div>
  );
}
