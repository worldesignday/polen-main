import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Button } from "@/registry/ds/button";
import { ToastProvider, useToast } from "@/registry/ds/toast";

function Demo({ fail }: { fail?: boolean }) {
  const toast = useToast();
  const run = () => new Promise<string>((resolve, reject) => setTimeout(() => (fail ? reject(new Error("x")) : resolve("ok")), 300));
  return (
    <>
      <Button onClick={() => toast({ color: "success", title: "Guardado" })}>Simple</Button>
      <Button onClick={() => toast.promise(run(), { loading: "Guardando…", success: (d) => `Listo: ${d}`, error: { title: "Falló", description: "Reintentá" } })}>Promesa</Button>
    </>
  );
}

describe("Toast", () => {
  it("toast() muestra título y se puede cerrar", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <Demo />
      </ToastProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Simple" }));
    // Base UI anuncia en una región viva aparte y oculta el viewport hasta que se enfoca: los textos aparecen dos veces
    expect((await screen.findAllByText("Guardado")).length).toBeGreaterThan(0);
    // el botón Cerrar lleva aria-hidden hasta que el toast recibe foco o hover → se busca por atributo
    await user.click(document.querySelector<HTMLButtonElement>('button[aria-label="Cerrar"]')!);
    await waitFor(() => expect(screen.queryAllByText("Guardado")).toHaveLength(0));
  });

  it("toast.promise pasa de cargando a éxito", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <Demo />
      </ToastProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Promesa" }));
    expect((await screen.findAllByText("Guardando…")).length).toBeGreaterThan(0);
    expect((await screen.findAllByText("Listo: ok")).length).toBeGreaterThan(0);
    expect(screen.queryAllByText("Guardando…")).toHaveLength(0);
  });

  it("toast.promise pasa de cargando a error con acción", async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <Demo fail />
      </ToastProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Promesa" }));
    expect((await screen.findAllByText("Falló")).length).toBeGreaterThan(0);
    expect(screen.getAllByText("Reintentá").length).toBeGreaterThan(0);
  });
});
