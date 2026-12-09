import { Button } from "@/registry/ds/button";
import { Chip } from "@/registry/ds/badge";
import { Drawer, DrawerBody, DrawerClose, DrawerFooter, DrawerHeader } from "@/registry/ds/drawer";

export default function DrawerBasic() {
  return (
    <div className="flex flex-wrap gap-3">
      <Drawer trigger={<Button variant="stroke">Ver detalle</Button>}>
        <DrawerHeader title="Cálculo I" description="Comisión 2 · Lunes y miércoles, 8:00" />
        <DrawerBody className="space-y-4">
          <Chip status="success">Con cupo</Chip>
          <p>Límites, derivadas e integrales en una variable. Correlativa de Cálculo II y Física I.</p>
          <p>Docente: Julia Arce. Aula 204, Campus Centro.</p>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose>
            <Button variant="stroke">Cerrar</Button>
          </DrawerClose>
          <Button>Inscribirme</Button>
        </DrawerFooter>
      </Drawer>
      <Drawer side="bottom" trigger={<Button variant="tonal">Desde abajo</Button>}>
        <DrawerHeader title="Ordenar por" closable={false} />
        <DrawerBody className="pb-6">Nombre · Cupo · Horario · Docente</DrawerBody>
      </Drawer>
    </div>
  );
}
