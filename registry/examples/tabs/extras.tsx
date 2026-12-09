import { Badge } from "@/registry/ds/badge";
import { Home } from "@/registry/ds/icons";
import { Tab, TabList, Tabs } from "@/registry/ds/tabs";

export default function TabsExtras() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-8">
      <Tabs defaultValue="inicio">
        <TabList aria-label="Con icono y contador">
          <Tab value="inicio" icon={<Home />}>Inicio</Tab>
          <Tab value="mensajes" badge={<Badge size="sm">2</Badge>}>Mensajes</Tab>
          <Tab value="tareas" badge={<Badge size="sm">14</Badge>}>Tareas</Tab>
        </TabList>
      </Tabs>
      <Tabs variant="solid" radius="semi" size="sm" defaultValue="dia">
        <TabList aria-label="Solid, semi, small">
          <Tab value="dia">Día</Tab>
          <Tab value="semana">Semana</Tab>
          <Tab value="mes">Mes</Tab>
        </TabList>
      </Tabs>
    </div>
  );
}
