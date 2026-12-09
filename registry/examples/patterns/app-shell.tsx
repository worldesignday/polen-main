import { Avatar } from "@/registry/ds/avatar";
import { Button } from "@/registry/ds/button";
import { BarChart, Bell, BookOpen, Calendar, Home, Settings } from "@/registry/ds/icons";
import { Navbar, NavbarActions, NavbarBrand, NavbarMobile } from "@/registry/ds/navbar";
import { Sidebar, SidebarGroup, SidebarItem, SidebarNav } from "@/registry/ds/sidebar";

const Logo = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <rect width="24" height="24" rx="6" fill="var(--primary)" />
    <path d="M7 12.5l3.5 3.5L17 9" stroke="var(--primary-fg)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

/** La misma navegación en los dos lugares: Sidebar en pantallas anchas, Drawer desde ☰ en angostas */
const items = (
  <>
    <SidebarItem href="#" icon={<Home />} active>
      Inicio
    </SidebarItem>
    <SidebarGroup label="Académico">
      <SidebarItem href="#" icon={<BookOpen />}>
        Materias
      </SidebarItem>
      <SidebarItem href="#" icon={<Calendar />}>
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
  </>
);

export default function AppShell() {
  return (
    <div className="@container flex h-[30rem] w-full flex-col overflow-hidden rounded-lg bg-bg-subtle">
      <Navbar position="static" collapse="sm" width="full">
        <NavbarBrand href="#">
          <Logo />
          Campus
        </NavbarBrand>
        <NavbarActions>
          <Button variant="stroke" size="sm" iconOnly={<Bell />} aria-label="Notificaciones" />
          <Avatar name="Julia Arce" size="sm" />
          <NavbarMobile>{items}</NavbarMobile>
        </NavbarActions>
      </Navbar>
      <div className="flex min-h-0 flex-1">
        <Sidebar collapsible className="@max-[640px]:hidden">
          <SidebarNav>{items}</SidebarNav>
        </Sidebar>
        <main className="min-w-0 flex-1 overflow-y-auto p-6">
          <h2 className="text-heading-xs font-semibold text-fg">Inicio</h2>
          <p className="mt-1 text-sm text-fg-muted">Hola Julia. Tenés 2 finales esta semana y una inscripción abierta.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {["Cálculo II · Final jueves 9:00", "Física I · Final viernes 14:00"].map((t) => (
              <div key={t} className="rounded-lg border border-border bg-bg-elevated p-4 text-sm text-fg">
                {t}
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
