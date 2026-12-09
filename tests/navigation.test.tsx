import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Breadcrumb, BreadcrumbItem } from "@/registry/ds/breadcrumb";
import { Pagination, pageRange } from "@/registry/ds/pagination";
import { Stepper } from "@/registry/ds/stepper";
import { Tab, TabList, TabPanel, Tabs } from "@/registry/ds/tabs";

describe("Tabs", () => {
  it("flechas y Enter cambian de tab; el panel se asocia", async () => {
    render(
      <Tabs defaultValue="a">
        <TabList aria-label="Secciones">
          <Tab value="a">General</Tab>
          <Tab value="b">Miembros</Tab>
        </TabList>
        <TabPanel value="a">Panel A</TabPanel>
        <TabPanel value="b">Panel B</TabPanel>
      </Tabs>,
    );
    const general = screen.getByRole("tab", { name: "General" });
    expect(general).toHaveAttribute("aria-selected", "true");
    general.focus();
    await userEvent.keyboard("{ArrowRight}{Enter}");
    const miembros = screen.getByRole("tab", { name: "Miembros" });
    expect(miembros).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel B");
    expect(screen.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", miembros.id);
  });
});

describe("Breadcrumb", () => {
  it("es un nav con lista y la página actual no es link", () => {
    render(
      <Breadcrumb>
        <BreadcrumbItem href="/" separator={false}>Inicio</BreadcrumbItem>
        <BreadcrumbItem current>Plan</BreadcrumbItem>
      </Breadcrumb>,
    );
    expect(screen.getByRole("navigation", { name: "Ruta de navegación" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Plan")).toHaveAttribute("aria-current", "page");
    expect(screen.queryByRole("link", { name: "Plan" })).toBeNull();
  });
});

describe("Pagination", () => {
  it("pageRange siempre muestra primera y última con elipsis", () => {
    expect(pageRange(1, 20)).toEqual([1, 2, 3, 4, 5, "ellipsis", 20]);
    expect(pageRange(10, 20)).toEqual([1, "ellipsis", 9, 10, 11, "ellipsis", 20]);
    expect(pageRange(20, 20)).toEqual([1, "ellipsis", 16, 17, 18, 19, 20]);
    expect(pageRange(2, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it("marca la actual, deshabilita los extremos y avisa el cambio", async () => {
    const onChange = vi.fn();
    render(<Pagination page={1} count={5} onPageChange={onChange} />);
    expect(screen.getByRole("button", { name: "Página 1" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("button", { name: "Página anterior" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Página 3" }));
    expect(onChange).toHaveBeenCalledWith(3);
  });
});

describe("Stepper", () => {
  it("expone el paso actual y los completados como botones", () => {
    const back = vi.fn();
    render(<Stepper steps={[{ label: "Datos", onClick: back }, { label: "Carrera" }, { label: "Fin" }]} current={1} />);
    expect(screen.getByRole("navigation", { name: "Progreso" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")[1]).toHaveAttribute("aria-current", "step");
    expect(screen.getByRole("button", { name: /Datos/ })).toBeInTheDocument();
  });
});
