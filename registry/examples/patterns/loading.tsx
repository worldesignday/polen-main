"use client";

import { useEffect, useState } from "react";
import { Button } from "@/registry/ds/button";
import { Card, CardBody, CardDescription, CardTitle } from "@/registry/ds/card";
import { EmptyState } from "@/registry/ds/empty-state";
import { Search } from "@/registry/ds/icons";
import { Skeleton } from "@/registry/ds/skeleton";

type State = "loading" | "data" | "empty";

export default function PatternLoading() {
  const [state, setState] = useState<State>("loading");
  useEffect(() => {
    if (state !== "loading") return;
    const id = setTimeout(() => setState("data"), 1800);
    return () => clearTimeout(id);
  }, [state]);

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex gap-2">
        {(["loading", "data", "empty"] as const).map((s) => (
          <Button key={s} size="sm" variant={state === s ? "tonal" : "stroke"} onClick={() => setState(s)}>
            {{ loading: "Cargando", data: "Con datos", empty: "Vacío" }[s]}
          </Button>
        ))}
      </div>
      <Card>
        {state === "loading" && (
          <CardBody className="gap-3" role="status" aria-busy="true" aria-label="Cargando materias">
            <Skeleton width="55%" className="text-lg" />
            <Skeleton />
            <Skeleton width="85%" />
          </CardBody>
        )}
        {state === "data" && (
          <CardBody>
            <CardTitle>Cálculo I</CardTitle>
            <CardDescription>Lunes y miércoles, 8:00. Comisión 2, aula 204. Quedan 12 lugares.</CardDescription>
          </CardBody>
        )}
        {state === "empty" && (
          <EmptyState size="sm" icon={<Search />} title="No hay materias en este horario" description="Probá con otra jornada o quitá el filtro de sede." actions={<Button size="sm" variant="stroke">Quitar filtros</Button>} />
        )}
      </Card>
    </div>
  );
}
