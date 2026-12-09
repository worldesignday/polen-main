import { Avatar } from "@/registry/ds/avatar";
import { BarChart, BookOpen, Calendar, Home, Settings } from "@/registry/ds/icons";
import { Sidebar, SidebarFooter, SidebarGroup, SidebarHeader, SidebarItem, SidebarNav, useSidebar } from "@/registry/ds/sidebar";
import { block, define, jsx } from "./types";

const Logo = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <rect width="24" height="24" rx="6" fill="var(--primary)" />
    <path d="M7 12.5l3.5 3.5L17 9" stroke="var(--primary-fg)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

function User() {
  const { collapsed } = useSidebar();
  return (
    <div className="flex items-center gap-3 px-2 py-1">
      <Avatar name="Julia Arce" size="sm" />
      {!collapsed && <span className="truncate text-sm font-medium text-fg">Julia Arce</span>}
    </div>
  );
}

export default define({
  controls: {
    variant: { type: "select", options: ["default", "subtle"], default: "default" },
    collapsed: { type: "boolean", default: false, label: "Plegado" },
    collapsible: { type: "boolean", default: true, label: "Botón para plegar" },
    groups: { type: "boolean", default: true, label: "Grupos" },
    nested: { type: "boolean", default: true, label: "Sub-ítems" },
    badge: { type: "boolean", default: true, label: "Badge" },
    footer: { type: "boolean", default: true, label: "Footer con usuario" },
  },
  render: (v) => {
    const materias = (
      <SidebarItem icon={<BookOpen />} href={v.nested ? undefined : "#"} items={v.nested ? [{ label: "Plan de estudios", href: "#" }, { label: "Correlativas", href: "#", active: true }] : undefined}>
        Materias
      </SidebarItem>
    );
    const calendario = (
      <SidebarItem href="#" icon={<Calendar />} badge={v.badge ? "2" : undefined}>
        Calendario
      </SidebarItem>
    );
    const notas = (
      <SidebarItem href="#" icon={<BarChart />}>
        Notas
      </SidebarItem>
    );
    const config = (
      <SidebarItem href="#" icon={<Settings />}>
        Configuración
      </SidebarItem>
    );
    return (
      <div className="flex h-96 w-full max-w-xl overflow-hidden rounded-lg border border-border bg-bg">
        <Sidebar key={String(v.collapsed)} variant={v.variant as never} defaultCollapsed={v.collapsed} collapsible={v.collapsible}>
          <SidebarHeader logo={<Logo />} href="#">
            Campus
          </SidebarHeader>
          <SidebarNav>
            <SidebarItem href="#" icon={<Home />} active={!v.nested}>
              Inicio
            </SidebarItem>
            {v.groups ? (
              <>
                <SidebarGroup label="Académico">
                  {materias}
                  {calendario}
                  {notas}
                </SidebarGroup>
                <SidebarGroup label="Cuenta">{config}</SidebarGroup>
              </>
            ) : (
              <>
                {materias}
                {calendario}
                {notas}
                {config}
              </>
            )}
          </SidebarNav>
          {v.footer && (
            <SidebarFooter>
              <User />
            </SidebarFooter>
          )}
        </Sidebar>
        <div className="flex-1 p-6 text-sm text-fg-muted">Contenido de la página</div>
      </div>
    );
  },
  snippet: (v) => {
    const items = [
      jsx("SidebarItem", { icon: "{<BookOpen />}", href: v.nested ? undefined : "/materias", items: v.nested ? '{[{ label: "Plan de estudios", href: "/plan" }, { label: "Correlativas", href: "/correlativas", active: true }]}' : undefined }, {}, "Materias"),
      jsx("SidebarItem", { href: "/calendario", icon: "{<Calendar />}", badge: v.badge ? "2" : undefined }, {}, "Calendario"),
      jsx("SidebarItem", { href: "/notas", icon: "{<BarChart />}" }, {}, "Notas"),
    ];
    const config = jsx("SidebarItem", { href: "/configuracion", icon: "{<Settings />}" }, {}, "Configuración");
    return block("Sidebar", { variant: v.variant, defaultCollapsed: v.collapsed, collapsible: v.collapsible }, { variant: "default" }, [
      block("SidebarHeader", { logo: "{<Logo />}", href: "/" }, {}, ["Campus"]),
      block("SidebarNav", {}, {}, [
        jsx("SidebarItem", { href: "/", icon: "{<Home />}", active: !v.nested }, {}, "Inicio"),
        ...(v.groups ? [block("SidebarGroup", { label: "Académico" }, {}, items), block("SidebarGroup", { label: "Cuenta" }, {}, [config])] : [...items, config]),
      ]),
      ...(v.footer ? [block("SidebarFooter", {}, {}, ["<UserMenu />"])] : []),
    ]);
  },
});
