import { Badge } from "@/registry/ds/badge";
import { BarChart, Settings, Users } from "@/registry/ds/icons";
import { Tab, TabList, TabPanel, Tabs } from "@/registry/ds/tabs";
import { block, define, jsx } from "./types";

const tabs = [
  { value: "general", label: "General", icon: <Settings />, iconName: "Settings", panel: "Nombre, idioma y zona horaria de tu cuenta." },
  { value: "miembros", label: "Miembros", icon: <Users />, iconName: "Users", panel: "Quién tiene acceso y con qué permisos." },
  { value: "informes", label: "Informes", icon: <BarChart />, iconName: "BarChart", panel: "Descargas y reportes programados." },
];

export default define({
  controls: {
    variant: { type: "select", options: ["underline", "solid", "segmented", "outline"], default: "underline" },
    size: { type: "select", options: ["sm", "md"], default: "md" },
    radius: { type: "select", options: ["full", "semi"], default: "full" },
    icon: { type: "boolean", default: false, label: "Iconos" },
    badge: { type: "boolean", default: false, label: "Badge" },
    disabled: { type: "boolean", default: false, label: "Una deshabilitada" },
  },
  render: (v) => (
    <Tabs defaultValue="general" variant={v.variant as never} size={v.size as never} radius={v.radius as never} className="w-full max-w-lg">
      <TabList aria-label="Configuración de la cuenta">
        {tabs.map((t, i) => (
          <Tab key={t.value} value={t.value} icon={v.icon ? t.icon : undefined} badge={v.badge && i === 1 ? <Badge size="sm">3</Badge> : undefined} disabled={v.disabled && i === 2}>
            {t.label}
          </Tab>
        ))}
      </TabList>
      {tabs.map((t) => (
        <TabPanel key={t.value} value={t.value} className="text-sm text-fg-muted">
          {t.panel}
        </TabPanel>
      ))}
    </Tabs>
  ),
  snippet: (v) =>
    block("Tabs", { defaultValue: "general", variant: v.variant, size: v.size, radius: v.radius }, { variant: "underline", size: "md", radius: "full" }, [
      block(
        "TabList",
        { "aria-label": "Configuración de la cuenta" },
        {},
        tabs.map((t, i) =>
          jsx("Tab", { value: t.value, icon: v.icon ? `{<${t.iconName} />}` : undefined, badge: v.badge && i === 1 ? '{<Badge size="sm">3</Badge>}' : undefined, disabled: v.disabled && i === 2 }, {}, t.label),
        ),
      ),
      ...tabs.map((t) => jsx("TabPanel", { value: t.value }, {}, "…")),
    ]),
});
