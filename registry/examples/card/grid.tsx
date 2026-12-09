import { Badge } from "@/registry/ds/badge";
import { Card, CardBody, CardDescription, CardMedia, CardTitle } from "@/registry/ds/card";

const carreras = [
  { nombre: "Ingeniería en Sistemas", duracion: "5 años · Presencial", tag: "Más elegida", from: "from-primary-subtle", to: "to-info-subtle" },
  { nombre: "Ciencia de Datos", duracion: "4 años · Híbrida", tag: "Nueva", from: "from-info-subtle", to: "to-primary-faint" },
  { nombre: "Diseño Gráfico", duracion: "4 años · Presencial", tag: undefined, from: "from-warning-faint", to: "to-primary-subtle" },
  { nombre: "Economía", duracion: "4 años · Virtual", tag: "Cupos", from: "from-primary-faint", to: "to-warning-faint" },
  { nombre: "Psicología", duracion: "5 años · Presencial", tag: undefined, from: "from-info-subtle", to: "to-warning-faint" },
  { nombre: "Arquitectura", duracion: "6 años · Presencial", tag: undefined, from: "from-primary-subtle", to: "to-primary-faint" },
];

/** Grilla responsive de cards link: 1 → 2 → 3 columnas, misma altura por fila, una sola acción por card (toda la card) */
export default function CardGrid() {
  return (
    <ul className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Carreras">
      {carreras.map((c) => (
        <li key={c.nombre} className="flex">
          <Card href="#" className="flex-1">
            <CardMedia ratio="4/3">
              <div className={`bg-linear-to-br ${c.from} ${c.to}`} />
            </CardMedia>
            <CardBody>
              {c.tag && (
                <div>
                  <Badge size="sm">{c.tag}</Badge>
                </div>
              )}
              <CardTitle>{c.nombre}</CardTitle>
              <CardDescription>{c.duracion}</CardDescription>
            </CardBody>
          </Card>
        </li>
      ))}
    </ul>
  );
}
