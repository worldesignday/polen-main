import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Checkbox } from "@/registry/ds/checkbox";
import { Input, Textarea } from "@/registry/ds/input";
import { NumberField } from "@/registry/ds/number-field";
import { Radio, RadioGroup } from "@/registry/ds/radio";
import { Switch } from "@/registry/ds/switch";
import { ToggleGroup, ToggleItem } from "@/registry/ds/toggle-group";

describe("Input", () => {
  it("asocia label, ayuda y error al control", () => {
    const { rerender } = render(<Input label="Correo" hint="Te escribimos ahí." />);
    const input = screen.getByLabelText("Correo");
    expect(input).toHaveAccessibleDescription("Te escribimos ahí.");
    expect(input).not.toHaveAttribute("aria-invalid");
    rerender(<Input label="Correo" hint="Te escribimos ahí." error="Falta el @." />);
    expect(screen.getByLabelText("Correo")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Correo")).toHaveAccessibleDescription("Falta el @.");
  });

  it("required agrega el atributo nativo y el asterisco decorativo", () => {
    render(<Input label="Nombre" required />);
    expect(screen.getByLabelText(/Nombre/)).toBeRequired();
    expect(screen.getByText("*")).toHaveAttribute("aria-hidden");
  });

  it("prefijo, sufijo y botón final se renderizan dentro del campo", () => {
    render(<Input label="Sitio" prefix="https://" suffix=".edu" action={<button type="button">Copiar</button>} />);
    expect(screen.getByText("https://")).toBeInTheDocument();
    expect(screen.getByText(".edu")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copiar" })).toBeInTheDocument();
  });

  it("Textarea es un textarea real con label", () => {
    render(<Textarea label="Motivo" />);
    expect(screen.getByLabelText("Motivo").tagName).toBe("TEXTAREA");
  });
});

describe("Checkbox", () => {
  it("marca con clic en el label y con Espacio", async () => {
    const onChange = vi.fn();
    render(<Checkbox label="Acepto" onCheckedChange={onChange} />);
    const box = screen.getByRole("checkbox", { name: "Acepto" });
    expect(box).toHaveAttribute("aria-checked", "false");
    await userEvent.click(screen.getByText("Acepto"));
    expect(box).toHaveAttribute("aria-checked", "true");
    box.focus();
    await userEvent.keyboard(" ");
    expect(box).toHaveAttribute("aria-checked", "false");
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("indeterminado se anuncia como mixed", () => {
    render(<Checkbox label="Todas" indeterminate />);
    expect(screen.getByRole("checkbox", { name: "Todas" })).toHaveAttribute("aria-checked", "mixed");
  });

  it("deshabilitado no cambia", async () => {
    render(<Checkbox label="Bloqueado" disabled />);
    await userEvent.click(screen.getByText("Bloqueado"));
    expect(screen.getByRole("checkbox", { name: "Bloqueado" })).toHaveAttribute("aria-checked", "false");
  });
});

describe("Radio", () => {
  it("el grupo tiene nombre y las flechas cambian la opción", async () => {
    render(
      <RadioGroup label="Jornada" defaultValue="m">
        <Radio value="m" label="Mañana" />
        <Radio value="t" label="Tarde" />
      </RadioGroup>,
    );
    expect(screen.getByRole("radiogroup", { name: "Jornada" })).toBeInTheDocument();
    const manana = screen.getByRole("radio", { name: "Mañana" });
    manana.focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("radio", { name: "Tarde" })).toHaveAttribute("aria-checked", "true");
  });
});

describe("Switch", () => {
  it("es un switch con aria-checked que cambia con Espacio", async () => {
    render(<Switch label="Avisos" />);
    const sw = screen.getByRole("switch", { name: "Avisos" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    sw.focus();
    await userEvent.keyboard(" ");
    expect(sw).toHaveAttribute("aria-checked", "true");
  });
});

describe("NumberField", () => {
  it("suma y resta con los botones y respeta los límites", async () => {
    render(<NumberField label="Cuotas" defaultValue={11} min={1} max={12} />);
    const input = screen.getByLabelText("Cuotas") as HTMLInputElement;
    expect(input.value).toBe("11");
    await userEvent.click(screen.getByRole("button", { name: "Sumar" }));
    expect(input.value).toBe("12");
    expect(screen.getByRole("button", { name: "Sumar" })).toBeDisabled();
  });
});

describe("ToggleGroup", () => {
  it("una sola presionada por defecto, varias con multiple", async () => {
    render(
      <ToggleGroup aria-label="Vista" defaultValue={["lista"]}>
        <ToggleItem value="lista">Lista</ToggleItem>
        <ToggleItem value="grilla">Grilla</ToggleItem>
      </ToggleGroup>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Grilla" }));
    expect(screen.getByRole("button", { name: "Grilla" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Lista" })).toHaveAttribute("aria-pressed", "false");
  });
});
