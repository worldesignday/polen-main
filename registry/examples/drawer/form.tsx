import { Button } from "@/registry/ds/button";
import { Checkbox } from "@/registry/ds/checkbox";
import { Drawer, DrawerBody, DrawerClose, DrawerFooter, DrawerHeader } from "@/registry/ds/drawer";
import { Plus } from "@/registry/ds/icons";
import { Input, Textarea } from "@/registry/ds/input";
import { Select } from "@/registry/ds/select";

const comisiones = ["Comisión 1 · Lunes 8:00", "Comisión 2 · Martes 14:00", "Comisión 3 · Jueves 19:00"].map((c) => ({ label: c, value: c }));

/** Un formulario corto sin salir de la página: el cuerpo scrollea, el footer con las acciones queda fijo */
export default function DrawerForm() {
  return (
    <Drawer size="md" trigger={<Button iconLeft={<Plus />}>Nueva consulta</Button>}>
      <DrawerHeader title="Consulta al docente" description="Te responde en el campus en 48 h hábiles." />
      <DrawerBody className="space-y-5 py-4">
        <Select label="Comisión" options={comisiones} defaultValue={comisiones[0].value} />
        <Input label="Asunto" placeholder="Duda sobre el TP 2" required />
        <Textarea label="Consulta" placeholder="Contá qué parte no te cierra, y qué probaste." hint="Hasta 1000 caracteres." required />
        <Checkbox size="sm" label="Avisarme por correo cuando respondan" defaultChecked />
      </DrawerBody>
      <DrawerFooter>
        <DrawerClose>
          <Button variant="stroke">Cancelar</Button>
        </DrawerClose>
        <DrawerClose>
          <Button>Enviar consulta</Button>
        </DrawerClose>
      </DrawerFooter>
    </Drawer>
  );
}
