"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Accordion, AccordionItem } from "@/registry/ds/accordion";
import { Alert } from "@/registry/ds/alert";
import { Avatar, AvatarGroup } from "@/registry/ds/avatar";
import { Badge, Chip } from "@/registry/ds/badge";
import { Button } from "@/registry/ds/button";
import { Checkbox } from "@/registry/ds/checkbox";
import { ArrowUpRight, Plus } from "@/registry/ds/icons";
import { Input } from "@/registry/ds/input";
import { Progress } from "@/registry/ds/progress";
import { Select } from "@/registry/ds/select";
import { Slider } from "@/registry/ds/slider";
import { Stepper } from "@/registry/ds/stepper";
import { Switch } from "@/registry/ds/switch";
import { Tab, TabList, Tabs } from "@/registry/ds/tabs";
import { ToggleGroup, ToggleItem } from "@/registry/ds/toggle-group";
import { Pagination } from "@/registry/ds/pagination";

/**
 * Grilla de componentes reales en la landing. Cada tile es el componente vivo
 * (interactivo) + un link a su página; el link va aparte para no anidar
 * controles dentro de un <a>.
 */
function Tile({ title, href, span, children }: { title: string; href: string; span?: boolean; children: ReactNode }) {
  return (
    <li className={`group/tile flex flex-col overflow-hidden rounded-2xl border border-border bg-bg-elevated transition-[border-color,box-shadow] hover:border-border-hover hover:shadow-sm ${span ? "sm:col-span-2" : ""}`}>
      <div className="flex min-h-40 flex-1 items-center justify-center p-6 [background-image:radial-gradient(var(--border-subtle)_1px,transparent_0)] [background-size:16px_16px]">
        {children}
      </div>
      <Link
        href={href}
        className="flex items-center justify-between border-t border-border-subtle px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:bg-bg-subtle focus-visible:bg-bg-subtle focus-visible:outline-none"
      >
        {title}
        <ArrowUpRight className="size-4 text-icon-subtle transition-transform group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5" />
      </Link>
    </li>
  );
}

function ShowcasePagination() {
  const [page, setPage] = useState(3);
  return <Pagination size="sm" page={page} count={8} onPageChange={setPage} label="Paginación de ejemplo" />;
}

const sedes = [
  { label: "Campus Norte", value: "n" },
  { label: "Campus Centro", value: "c" },
  { label: "Virtual", value: "v" },
];

export function Showcase() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Tile title="Button" href="/especialidades/digital/componentes/button">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button iconLeft={<Plus />}>Inscribirme</Button>
          <Button variant="stroke">Ver programa</Button>
          <Button variant="tonal" size="sm">Más</Button>
        </div>
      </Tile>
      <Tile title="Input" href="/especialidades/digital/componentes/input">
        <div className="w-full max-w-64">
          <Input label="Correo institucional" placeholder="nombre@universidad.edu" />
        </div>
      </Tile>
      <Tile title="Select" href="/especialidades/digital/componentes/select">
        <div className="w-full max-w-64">
          <Select label="Sede" options={sedes} defaultValue="c" />
        </div>
      </Tile>
      <Tile title="Checkbox y Switch" href="/especialidades/digital/componentes/checkbox">
        <div className="flex flex-col gap-4">
          <Checkbox defaultChecked label="Recordar este dispositivo" />
          <Switch defaultChecked label="Notificaciones por correo" />
        </div>
      </Tile>
      <Tile title="Tabs" href="/especialidades/digital/componentes/tabs">
        <Tabs defaultValue="g">
          <TabList aria-label="Ejemplo de tabs">
            <Tab value="g">General</Tab>
            <Tab value="m">Miembros</Tab>
            <Tab value="f">Facturación</Tab>
          </TabList>
        </Tabs>
      </Tile>
      <Tile title="Badge y Chip" href="/especialidades/digital/componentes/badge">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="fill">Nuevo</Badge>
          <Badge>Beca 50%</Badge>
          <Chip status="success">Activo</Chip>
          <Chip status="warning">Pendiente</Chip>
        </div>
      </Tile>
      <Tile title="Alert" href="/especialidades/digital/componentes/alert" span>
        <div className="w-full max-w-md">
          <Alert color="success" size="sm" title="Inscripción confirmada">
            Ya podés ver tus materias en el calendario.
          </Alert>
        </div>
      </Tile>
      <Tile title="Toggle group" href="/especialidades/digital/componentes/toggle-group">
        <ToggleGroup aria-label="Período" defaultValue={["s"]}>
          <ToggleItem value="d">Día</ToggleItem>
          <ToggleItem value="s">Semana</ToggleItem>
          <ToggleItem value="m">Mes</ToggleItem>
        </ToggleGroup>
      </Tile>
      <Tile title="Slider" href="/especialidades/digital/componentes/slider">
        <div className="w-full max-w-56">
          <Slider label="Cuota mensual" defaultValue={[20, 65]} showValue format={(v) => `${v}%`} />
        </div>
      </Tile>
      <Tile title="Progress" href="/especialidades/digital/componentes/progress">
        <div className="w-full max-w-56">
          <Progress value={3} max={8} label="Pasos completados" showValue />
        </div>
      </Tile>
      <Tile title="Avatar" href="/especialidades/digital/componentes/avatar">
        <AvatarGroup size="md" max={4} label="Docentes">
          <Avatar name="Julia Arce" />
          <Avatar name="Martín Ferro" />
          <Avatar name="Lucía Paz" />
          <Avatar name="Carlos Vega" />
          <Avatar name="Ana Ríos" />
        </AvatarGroup>
      </Tile>
      <Tile title="Pagination" href="/especialidades/digital/componentes/pagination">
        <ShowcasePagination />
      </Tile>
      <Tile title="Stepper" href="/especialidades/digital/componentes/stepper" span>
        <div className="w-full max-w-lg">
          <Stepper size="sm" current={2} label="Inscripción" steps={[{ label: "Datos" }, { label: "Carrera" }, { label: "Documentación" }, { label: "Confirmación" }]} />
        </div>
      </Tile>
      <Tile title="Accordion" href="/especialidades/digital/componentes/accordion">
        <div className="w-full max-w-64">
          <Accordion size="sm" accent={false} defaultValue={["1"]}>
            <AccordionItem value="1" title="¿Cuándo abren?">En febrero y julio.</AccordionItem>
            <AccordionItem value="2" title="¿Hay becas?">Hasta el 50 %.</AccordionItem>
          </Accordion>
        </div>
      </Tile>
    </ul>
  );
}
