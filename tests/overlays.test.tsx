import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Accordion, AccordionItem } from "@/registry/ds/accordion";
import { Alert } from "@/registry/ds/alert";
import { Button } from "@/registry/ds/button";
import { Modal, ModalBody, ModalClose, ModalFooter, ModalHeader } from "@/registry/ds/modal";

describe("Modal", () => {
  it("abre con el disparador, se nombra por el título, cierra con Esc y devuelve el foco", async () => {
    render(
      <Modal trigger={<Button>Abrir</Button>}>
        <ModalHeader title="Cambiar comisión" subtitle="Desde la próxima clase." />
        <ModalBody>Contenido</ModalBody>
        <ModalFooter>
          <ModalClose>
            <Button variant="stroke">Cancelar</Button>
          </ModalClose>
        </ModalFooter>
      </Modal>,
    );
    const trigger = screen.getByRole("button", { name: "Abrir" });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Cambiar comisión" });
    expect(dialog).toHaveAccessibleDescription("Desde la próxima clase.");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(trigger).toHaveFocus();
  });
});

describe("Accordion", () => {
  it("abre de a uno y expone aria-expanded", async () => {
    render(
      <Accordion defaultValue={["1"]}>
        <AccordionItem value="1" title="Uno">A</AccordionItem>
        <AccordionItem value="2" title="Dos">B</AccordionItem>
      </Accordion>,
    );
    const uno = screen.getByRole("button", { name: "Uno" });
    const dos = screen.getByRole("button", { name: "Dos" });
    expect(uno).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(dos);
    expect(dos).toHaveAttribute("aria-expanded", "true");
    expect(uno).toHaveAttribute("aria-expanded", "false");
  });
});

describe("Alert", () => {
  it("se anuncia como status, con cierre nombrado", async () => {
    const onDismiss = vi.fn();
    render(<Alert color="danger" title="No pudimos guardar" onDismiss={onDismiss}>Reintentá.</Alert>);
    expect(screen.getByRole("status")).toHaveTextContent("No pudimos guardar");
    await userEvent.click(screen.getByRole("button", { name: "Cerrar" }));
    expect(onDismiss).toHaveBeenCalled();
  });

  it("role=alert solo cuando se pide", () => {
    render(<Alert role="alert" title="Bloqueado" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
});
