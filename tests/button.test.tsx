import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "@/registry/ds/button";

describe("Button", () => {
  it("es un <button type=button> por defecto", () => {
    render(<Button>Guardar</Button>);
    expect(screen.getByRole("button", { name: "Guardar" })).toHaveAttribute("type", "button");
  });

  it("con href renderiza un link con la misma apariencia", () => {
    render(<Button href="/carreras">Ver carreras</Button>);
    expect(screen.getByRole("link", { name: "Ver carreras" })).toHaveAttribute("href", "/carreras");
  });

  it("loading bloquea el clic, anuncia aria-busy y conserva el foco", async () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>Guardar</Button>);
    const btn = screen.getByRole("button", { name: "Guardar" });
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(btn).not.toBeDisabled();
    btn.focus();
    expect(btn).toHaveFocus();
    await userEvent.click(btn, { pointerEventsCheck: 0 });
    expect(onClick).not.toHaveBeenCalled();
  });

  it("iconOnly exige aria-label y lo expone como nombre", () => {
    render(<Button iconOnly={<svg />} aria-label="Buscar" />);
    expect(screen.getByRole("button", { name: "Buscar" })).toBeInTheDocument();
  });
});
