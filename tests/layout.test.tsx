import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Footer, FooterColumn, FooterColumns, FooterLink } from "@/registry/ds/footer";
import { Navbar, NavbarActions, NavbarBrand, NavbarLink, NavbarMenu, NavbarMenuLink, NavbarMobile, NavbarMobileLink, NavbarNav } from "@/registry/ds/navbar";
import { Sidebar, SidebarGroup, SidebarItem, SidebarNav } from "@/registry/ds/sidebar";

describe("Navbar", () => {
  it("la navegación tiene nombre, el link activo lleva aria-current y el desplegable abre con clic", async () => {
    render(
      <Navbar position="static">
        <NavbarBrand href="/">Campus</NavbarBrand>
        <NavbarNav>
          <NavbarLink href="/" active>
            Inicio
          </NavbarLink>
          <NavbarMenu label="Académico">
            <NavbarMenuLink href="/materias" label="Materias" description="Plan de estudios" />
          </NavbarMenu>
        </NavbarNav>
      </Navbar>,
    );
    expect(screen.getByRole("banner")).toBeInTheDocument();
    const nav = screen.getByRole("navigation", { name: "Principal" });
    expect(within(nav).getByRole("link", { name: "Inicio" })).toHaveAttribute("aria-current", "page");
    const trigger = within(nav).getByRole("button", { name: "Académico" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    expect(await screen.findByRole("link", { name: /Materias/ })).toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("☰ abre un Drawer con la navegación", async () => {
    render(
      <Navbar position="static" collapse="lg">
        <NavbarActions>
          <NavbarMobile>
            <NavbarMobileLink href="/" active>
              Inicio
            </NavbarMobileLink>
          </NavbarMobile>
        </NavbarActions>
      </Navbar>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Abrir menú" }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("navigation", { name: "Menú" })).toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: "Inicio" })).toHaveAttribute("aria-current", "page");
  });
});

describe("Sidebar", () => {
  it("el ítem activo lleva aria-current y un grupo anidado abre con clic", async () => {
    render(
      <Sidebar>
        <SidebarNav>
          <SidebarItem href="/" active>
            Inicio
          </SidebarItem>
          <SidebarGroup label="Académico">
            <SidebarItem items={[{ label: "Plan de estudios", href: "/plan" }]}>Materias</SidebarItem>
          </SidebarGroup>
        </SidebarNav>
      </Sidebar>,
    );
    expect(screen.getByRole("link", { name: "Inicio" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("list", { name: "Académico" })).toBeInTheDocument();
    const group = screen.getByRole("button", { name: "Materias" });
    expect(group).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("link", { name: "Plan de estudios" })).not.toBeInTheDocument();
    await userEvent.click(group);
    expect(group).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Plan de estudios" })).toBeInTheDocument();
  });

  it("plegado conserva los nombres; un grupo anidado lo despliega; el botón pliega de nuevo", async () => {
    render(
      <Sidebar defaultCollapsed collapsible>
        <SidebarNav>
          <SidebarItem href="/" active>
            Inicio
          </SidebarItem>
          <SidebarItem items={[{ label: "Plan de estudios", href: "/plan" }]}>Materias</SidebarItem>
        </SidebarNav>
      </Sidebar>,
    );
    const aside = screen.getByRole("complementary");
    expect(aside).toHaveAttribute("data-collapsed", "true");
    expect(screen.getByRole("link", { name: "Inicio" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Desplegar menú" })).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(screen.getByRole("button", { name: "Materias" }));
    expect(aside).not.toHaveAttribute("data-collapsed");
    expect(screen.getByRole("link", { name: "Plan de estudios" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Plegar menú" }));
    expect(aside).toHaveAttribute("data-collapsed", "true");
  });
});

describe("Footer", () => {
  it("cada columna es una navegación con nombre y el link externo avisa", () => {
    render(
      <Footer>
        <FooterColumns>
          <FooterColumn title="Ayuda">
            <FooterLink href="https://status.example.edu" external>
              Estado del sistema
            </FooterLink>
          </FooterColumn>
        </FooterColumns>
      </Footer>,
    );
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    const nav = screen.getByRole("navigation", { name: "Ayuda" });
    const link = within(nav).getByRole("link", { name: /Estado del sistema/ });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer");
    expect(link).toHaveTextContent("se abre en una pestaña nueva");
  });
});
