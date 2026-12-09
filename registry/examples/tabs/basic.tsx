import { Tab, TabList, TabPanel, Tabs } from "@/registry/ds/tabs";

export default function TabsBasic() {
  return (
    <Tabs defaultValue="general" className="w-full max-w-lg">
      <TabList aria-label="Configuración de la cuenta">
        <Tab value="general">General</Tab>
        <Tab value="miembros">Miembros</Tab>
        <Tab value="facturacion">Facturación</Tab>
        <Tab value="ajustes" disabled>Ajustes</Tab>
      </TabList>
      <TabPanel value="general" className="text-sm text-fg-muted">Nombre, idioma y zona horaria de tu cuenta.</TabPanel>
      <TabPanel value="miembros" className="text-sm text-fg-muted">Quién tiene acceso y con qué permisos.</TabPanel>
      <TabPanel value="facturacion" className="text-sm text-fg-muted">Medios de pago, comprobantes y plan actual.</TabPanel>
      <TabPanel value="ajustes" className="text-sm text-fg-muted">Ajustes avanzados.</TabPanel>
    </Tabs>
  );
}
