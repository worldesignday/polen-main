import { Button } from "@/registry/ds/button";
import { ArrowUpRight, Close, DotsVertical, Plus } from "@/registry/ds/icons";
import { Menu, MenuGroup, MenuItem, MenuSeparator } from "@/registry/ds/menu";

export default function MenuBasic() {
  return (
    <Menu trigger={<Button variant="stroke" iconOnly={<DotsVertical />} aria-label="Más opciones" />} align="end">
      <MenuGroup label="Materia">
        <MenuItem icon={<Plus />} shortcut="⌘N">Agregar a mi plan</MenuItem>
        <MenuItem icon={<ArrowUpRight />} href="#">Ver programa</MenuItem>
        <MenuItem disabled>Compartir</MenuItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuItem icon={<Close />} destructive>Dar de baja</MenuItem>
    </Menu>
  );
}
