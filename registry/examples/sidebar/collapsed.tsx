import { BarChart, BookOpen, Calendar, Home, Settings } from "@/registry/ds/icons";
import { Sidebar, SidebarGroup, SidebarHeader, SidebarItem, SidebarNav } from "@/registry/ds/sidebar";

const Logo = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <rect width="24" height="24" rx="6" fill="var(--primary)" />
    <path d="M7 12.5l3.5 3.5L17 9" stroke="var(--primary-fg)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

/** Riel de iconos: pasá el mouse para ver los nombres; el ítem con sub-ítems despliega el sidebar */
export default function SidebarCollapsed() {
  return (
    <div className="flex h-96 w-full overflow-hidden rounded-lg">
      <Sidebar defaultCollapsed collapsible variant="subtle">
        <SidebarHeader logo={<Logo />} href="#">
          Campus
        </SidebarHeader>
        <SidebarNav>
          <SidebarItem href="#" icon={<Home />}>
            Inicio
          </SidebarItem>
          <SidebarGroup label="Académico">
            <SidebarItem icon={<BookOpen />} items={[{ label: "Plan de estudios", href: "#" }, { label: "Correlativas", href: "#", active: true }]}>
              Materias
            </SidebarItem>
            <SidebarItem href="#" icon={<Calendar />} badge="2">
              Calendario
            </SidebarItem>
            <SidebarItem href="#" icon={<BarChart />}>
              Notas
            </SidebarItem>
          </SidebarGroup>
          <SidebarGroup label="Cuenta">
            <SidebarItem href="#" icon={<Settings />}>
              Configuración
            </SidebarItem>
          </SidebarGroup>
        </SidebarNav>
      </Sidebar>
      <div className="flex-1 p-6 text-sm text-fg-muted">Correlativas de Cálculo II</div>
    </div>
  );
}
