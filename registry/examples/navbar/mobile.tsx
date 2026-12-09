import { Button } from "@/registry/ds/button";
import { Navbar, NavbarActions, NavbarBrand, NavbarLink, NavbarMobile, NavbarMobileLink, NavbarNav } from "@/registry/ds/navbar";

/** Con collapse="lg" la barra se pliega por debajo de 1024 px: acá ya está plegada */
export default function NavbarCollapsed() {
  return (
    <div className="w-full overflow-hidden rounded-lg bg-bg-subtle">
      <Navbar position="static" size="lg" variant="translucent" collapse="lg">
        <NavbarBrand href="#">Campus</NavbarBrand>
        <NavbarNav>
          <NavbarLink href="#" active>
            Inicio
          </NavbarLink>
          <NavbarLink href="#">Materias</NavbarLink>
          <NavbarLink href="#">Biblioteca</NavbarLink>
        </NavbarNav>
        <NavbarActions>
          <Button size="sm" variant="tonal">
            Ingresar
          </Button>
          <NavbarMobile>
            <NavbarMobileLink href="#" active>
              Inicio
            </NavbarMobileLink>
            <NavbarMobileLink href="#">Materias</NavbarMobileLink>
            <NavbarMobileLink href="#">Biblioteca</NavbarMobileLink>
          </NavbarMobile>
        </NavbarActions>
      </Navbar>
      <div className="h-24 bg-[radial-gradient(var(--primary-border)_1px,transparent_0)] [background-size:16px_16px]" aria-hidden />
    </div>
  );
}
