import { Tab, TabList, Tabs, type TabsVariant } from "@/registry/ds/tabs";

const variants: TabsVariant[] = ["underline", "solid", "segmented", "outline"];

export default function TabsVariants() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-8">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-fg-subtle">{variant}</span>
          <Tabs variant={variant} defaultValue="1">
            <TabList aria-label={`Ejemplo ${variant}`}>
              <Tab value="1">General</Tab>
              <Tab value="2">Miembros</Tab>
              <Tab value="3">Facturación</Tab>
            </TabList>
          </Tabs>
        </div>
      ))}
    </div>
  );
}
