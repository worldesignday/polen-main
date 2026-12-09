import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Calendar } from "@/registry/ds/calendar";
import { DatePicker, formatDate, parseDate } from "@/registry/ds/date-picker";

describe("parseDate / formatDate", () => {
  it("acepta dd/mm/aaaa con / - o . y rechaza fechas imposibles", () => {
    expect(formatDate(parseDate("09/03/2026"))).toBe("09/03/2026");
    expect(formatDate(parseDate("9-3-2026"))).toBe("09/03/2026");
    expect(parseDate("31/02/2026")).toBeNull();
    expect(parseDate("2026-03-09")).toBeNull();
  });
});

describe("Calendar", () => {
  it("es una grilla nombrada por el mes, con hoy marcado y días con nombre completo", () => {
    render(<Calendar defaultMonth={new Date(2026, 9, 1)} />);
    expect(screen.getByRole("grid", { name: /octubre de 2026/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /miércoles, 14 de octubre de 2026/ })).toBeInTheDocument();
    expect(screen.getAllByRole("columnheader")).toHaveLength(7);
  });

  it("flechas mueven el foco, PageDown cambia de mes y Enter elige", async () => {
    const onChange = vi.fn();
    render(<Calendar value={new Date(2026, 9, 14)} onChange={onChange} />);
    const day14 = screen.getByRole("button", { name: /14 de octubre/ });
    expect(day14).toHaveAttribute("tabindex", "0");
    day14.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: /15 de octubre/ })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("button", { name: /22 de octubre/ })).toHaveFocus();
    await userEvent.keyboard("{PageDown}");
    expect(screen.getByRole("grid", { name: /noviembre de 2026/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /22 de noviembre/ })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(onChange).toHaveBeenCalledWith(new Date(2026, 10, 22));
  });

  it("respeta min/max e isDateDisabled", async () => {
    const onChange = vi.fn();
    render(<Calendar defaultMonth={new Date(2026, 9, 1)} min={new Date(2026, 9, 5)} isDateDisabled={(d) => d.getDay() === 0} onChange={onChange} />);
    expect(screen.getByRole("button", { name: /, 2 de octubre/ })).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByRole("button", { name: /domingo, 11 de octubre/ })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(screen.getByRole("button", { name: /domingo, 11 de octubre/ }));
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: /martes, 6 de octubre/ }));
    expect(onChange).toHaveBeenCalledWith(new Date(2026, 9, 6));
  });

  it("en modo range, dos clics arman el período y se ordenan", async () => {
    const onChange = vi.fn();
    const { rerender } = render(<Calendar mode="range" defaultMonth={new Date(2026, 9, 1)} value={{ from: null, to: null }} onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: /, 10 de octubre/ }));
    expect(onChange).toHaveBeenLastCalledWith({ from: new Date(2026, 9, 10), to: null });
    rerender(<Calendar mode="range" defaultMonth={new Date(2026, 9, 1)} value={{ from: new Date(2026, 9, 10), to: null }} onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: /, 6 de octubre/ }));
    expect(onChange).toHaveBeenLastCalledWith({ from: new Date(2026, 9, 6), to: new Date(2026, 9, 10) });
  });
});

describe("DatePicker", () => {
  it("escribir una fecha válida la selecciona; una inválida muestra error", async () => {
    const onChange = vi.fn();
    render(<DatePicker label="Nacimiento" onChange={onChange} />);
    const input = screen.getByLabelText("Nacimiento");
    await userEvent.type(input, "09/03/2026{Enter}");
    expect(onChange).toHaveBeenCalledWith(new Date(2026, 2, 9));
    await userEvent.clear(input);
    await userEvent.type(input, "31/02/2026");
    await userEvent.tab();
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText(/dd\/mm\/aaaa/)).toBeInTheDocument();
  });

  it("el botón abre el calendario y elegir un día completa el campo", async () => {
    render(<DatePicker label="Inicio" defaultValue={new Date(2026, 9, 1)} />);
    await userEvent.click(screen.getByRole("button", { name: /Elegir fecha/ }));
    await userEvent.click(await screen.findByRole("button", { name: /, 20 de octubre/ }));
    expect(screen.getByLabelText("Inicio")).toHaveValue("20/10/2026");
  });
});
