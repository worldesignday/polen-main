import { Button } from "@/registry/ds/button";
import { Drawer, DrawerBody, DrawerClose, DrawerFooter, DrawerHeader } from "@/registry/ds/drawer";

const sizes = [
  { size: "sm" as const, title: "Detalle rápido", text: "Una ficha: nombre, estado, dos datos. Lo que entra sin scrollear." },
  { size: "md" as const, title: "Formulario", text: "Campos en una columna, con espacio para hints y errores." },
  { size: "lg" as const, title: "Contenido largo", text: "Tablas, previsualizaciones o un documento. Casi una página." },
];

/** sm (320), md (400) y lg (560): elegí el ancho por el contenido, no por el gusto. Del lado izquierdo, para navegación */
export default function DrawerSizes() {
  return (
    <div className="flex flex-wrap gap-3">
      {sizes.map((s) => (
        <Drawer key={s.size} size={s.size} trigger={<Button variant="stroke">{s.size}</Button>}>
          <DrawerHeader title={s.title} description={`size="${s.size}"`} />
          <DrawerBody>
            <p>{s.text}</p>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose>
              <Button variant="stroke">Cerrar</Button>
            </DrawerClose>
          </DrawerFooter>
        </Drawer>
      ))}
      <Drawer side="left" size="sm" trigger={<Button variant="tonal">Desde la izquierda</Button>}>
        <DrawerHeader title="Navegación" />
        <DrawerBody>
          <ul className="flex flex-col gap-1 text-sm">
            {["Inicio", "Materias", "Calendario", "Notas"].map((item) => (
              <li key={item}>
                <a href="#" className="block rounded-md px-3 py-2 font-medium text-fg hover:bg-bg-subtle">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </DrawerBody>
      </Drawer>
    </div>
  );
}
