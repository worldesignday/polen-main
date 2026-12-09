import { Button } from "@/registry/ds/button";
import { Drawer, DrawerBody, DrawerClose, DrawerFooter, DrawerHeader } from "@/registry/ds/drawer";
import { block, define, jsx } from "./types";

export default define({
  controls: {
    side: { type: "select", options: ["right", "left", "bottom"], default: "right", label: "Lado" },
    size: { type: "select", options: ["sm", "md", "lg"], default: "md" },
    title: { type: "text", default: "Cálculo I" },
    description: { type: "text", default: "Comisión 2 · Lunes y miércoles, 8:00", label: "Descripción" },
    closable: { type: "boolean", default: true, label: "Con ✕" },
    footer: { type: "boolean", default: true },
  },
  render: (v) => (
    <Drawer side={v.side as never} size={v.size as never} trigger={<Button variant="stroke">Abrir drawer</Button>}>
      <DrawerHeader title={v.title} description={v.description || undefined} closable={v.closable || !v.footer} />
      <DrawerBody className="space-y-4">
        <p>Límites, derivadas e integrales en una variable. Correlativa de Cálculo II y Física I.</p>
        <p>Docente: Julia Arce. Aula 204, Campus Centro.</p>
      </DrawerBody>
      {v.footer && (
        <DrawerFooter>
          <DrawerClose>
            <Button variant="stroke">Cerrar</Button>
          </DrawerClose>
          <Button>Inscribirme</Button>
        </DrawerFooter>
      )}
    </Drawer>
  ),
  snippet: (v) =>
    block("Drawer", { side: v.side, size: v.size, trigger: '{<Button variant="stroke">Abrir drawer</Button>}' }, { side: "right", size: "md" }, [
      jsx("DrawerHeader", { title: v.title, description: v.description, closable: v.closable || !v.footer ? undefined : "{false}" }, {}),
      "<DrawerBody>…</DrawerBody>",
      ...(v.footer ? [block("DrawerFooter", {}, {}, ['<DrawerClose>\n  <Button variant="stroke">Cerrar</Button>\n</DrawerClose>', "<Button onClick={save}>Inscribirme</Button>"])] : []),
    ]),
});
