import { Button } from "@/registry/ds/button";
import { BookOpen, Calendar, Search } from "@/registry/ds/icons";
import { Navbar, NavbarActions, NavbarBrand, NavbarLink, NavbarMenu, NavbarMenuLink, NavbarMobile, NavbarMobileGroup, NavbarMobileLink, NavbarNav } from "@/registry/ds/navbar";
import { block, define, jsx } from "./types";

const Logo = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <rect width="24" height="24" rx="6" fill="var(--primary)" />
    <path d="M7 12.5l3.5 3.5L17 9" stroke="var(--primary-fg)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

export default define({
  controls: {
    size: { type: "select", options: ["md", "lg"], default: "md" },
    variant: { type: "select", options: ["solid", "translucent"], default: "solid" },
    collapse: { type: "select", options: ["never", "sm", "md", "lg"], default: "never", label: "Se pliega a ☰ bajo" },
    menu: { type: "boolean", default: true, label: "Con desplegable" },
    actions: { type: "boolean", default: true, label: "Acciones" },
  },
  render: (v) => (
    <div className="w-full overflow-hidden rounded-lg border border-border bg-bg">
      <Navbar position="static" size={v.size as never} variant={v.variant as never} collapse={v.collapse as never}>
        <NavbarBrand href="#">
          <Logo />
          Campus
        </NavbarBrand>
        <NavbarNav>
          <NavbarLink href="#" active>
            Inicio
          </NavbarLink>
          {v.menu ? (
            <NavbarMenu label="Académico">
              <NavbarMenuLink href="#" icon={<BookOpen />} label="Materias" description="Plan de estudios y correlativas" />
              <NavbarMenuLink href="#" icon={<Calendar />} label="Calendario" description="Cursada, finales y feriados" />
            </NavbarMenu>
          ) : (
            <NavbarLink href="#">Académico</NavbarLink>
          )}
          <NavbarLink href="#">Biblioteca</NavbarLink>
          <NavbarLink href="#">Ayuda</NavbarLink>
        </NavbarNav>
        <NavbarActions>
          {v.actions && (
            <>
              <Button variant="stroke" size="sm" iconOnly={<Search />} aria-label="Buscar" />
              <Button size="sm">Ingresar</Button>
            </>
          )}
          <NavbarMobile>
            <NavbarMobileLink href="#" active>
              Inicio
            </NavbarMobileLink>
            <NavbarMobileGroup label="Académico">
              <NavbarMobileLink href="#" icon={<BookOpen />}>
                Materias
              </NavbarMobileLink>
              <NavbarMobileLink href="#" icon={<Calendar />}>
                Calendario
              </NavbarMobileLink>
            </NavbarMobileGroup>
            <NavbarMobileLink href="#">Biblioteca</NavbarMobileLink>
            <NavbarMobileLink href="#">Ayuda</NavbarMobileLink>
          </NavbarMobile>
        </NavbarActions>
      </Navbar>
      <div className="space-y-3 px-6 py-5" aria-hidden>
        <div className="h-4 w-1/3 rounded bg-primary-subtle" />
        <div className="h-3 w-2/3 rounded bg-surface" />
        <div className="h-3 w-1/2 rounded bg-surface" />
      </div>
    </div>
  ),
  snippet: (v) =>
    block("Navbar", { size: v.size, variant: v.variant, collapse: v.collapse }, { size: "md", variant: "solid", collapse: "md" }, [
      block("NavbarBrand", { href: "/" }, {}, ["<Logo />", "Campus"]),
      block("NavbarNav", {}, {}, [
        jsx("NavbarLink", { href: "/", active: true }, {}, "Inicio"),
        ...(v.menu
          ? [
              block("NavbarMenu", { label: "Académico" }, {}, [
                jsx("NavbarMenuLink", { href: "/materias", icon: "{<BookOpen />}", label: "Materias", description: "Plan de estudios y correlativas" }, {}),
                jsx("NavbarMenuLink", { href: "/calendario", icon: "{<Calendar />}", label: "Calendario", description: "Cursada, finales y feriados" }, {}),
              ]),
            ]
          : [jsx("NavbarLink", { href: "/academico" }, {}, "Académico")]),
        jsx("NavbarLink", { href: "/biblioteca" }, {}, "Biblioteca"),
      ]),
      block("NavbarActions", {}, {}, [
        ...(v.actions ? ['<Button size="sm">Ingresar</Button>'] : []),
        block("NavbarMobile", {}, {}, [jsx("NavbarMobileLink", { href: "/", active: true }, {}, "Inicio"), jsx("NavbarMobileLink", { href: "/biblioteca" }, {}, "Biblioteca")]),
      ]),
    ]),
});
