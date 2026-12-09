import { Button } from "@/registry/ds/button";
import { ArrowUpRight, Close, DotsVertical, Plus } from "@/registry/ds/icons";
import { Menu, MenuGroup, MenuItem, MenuSeparator } from "@/registry/ds/menu";
import { block, define, jsx } from "./types";

export default define({
  controls: {
    trigger: { type: "select", options: ["icon", "button"], default: "icon", label: "Disparador" },
    side: { type: "select", options: ["top", "right", "bottom", "left"], default: "bottom", label: "Lado" },
    align: { type: "select", options: ["start", "center", "end"], default: "start", label: "Alineación" },
    group: { type: "boolean", default: true, label: "Con grupo" },
    icons: { type: "boolean", default: true, label: "Iconos" },
    shortcuts: { type: "boolean", default: false, label: "Atajos" },
    destructive: { type: "boolean", default: true, label: "Acción destructiva" },
  },
  render: (v) => {
    const items = (
      <>
        <MenuItem icon={v.icons ? <Plus /> : undefined} shortcut={v.shortcuts ? "⌘N" : undefined}>
          Agregar a mi plan
        </MenuItem>
        <MenuItem icon={v.icons ? <ArrowUpRight /> : undefined} shortcut={v.shortcuts ? "⌘O" : undefined} href="#">
          Ver programa
        </MenuItem>
        <MenuItem disabled>Compartir</MenuItem>
      </>
    );
    return (
      <Menu
        trigger={v.trigger === "icon" ? <Button variant="stroke" iconOnly={<DotsVertical />} aria-label="Más opciones" /> : <Button variant="stroke">Opciones</Button>}
        side={v.side as never}
        align={v.align as never}
      >
        {v.group ? <MenuGroup label="Materia">{items}</MenuGroup> : items}
        {v.destructive && (
          <>
            <MenuSeparator />
            <MenuItem icon={v.icons ? <Close /> : undefined} destructive>
              Dar de baja
            </MenuItem>
          </>
        )}
      </Menu>
    );
  },
  snippet: (v) => {
    const items = [
      jsx("MenuItem", { icon: v.icons ? "{<Plus />}" : undefined, shortcut: v.shortcuts ? "⌘N" : undefined, onClick: "{add}" }, {}, "Agregar a mi plan"),
      jsx("MenuItem", { icon: v.icons ? "{<ArrowUpRight />}" : undefined, shortcut: v.shortcuts ? "⌘O" : undefined, href: "/programa" }, {}, "Ver programa"),
      jsx("MenuItem", { disabled: true }, {}, "Compartir"),
    ];
    const trigger = v.trigger === "icon" ? '{<Button variant="stroke" iconOnly={<DotsVertical />} aria-label="Más opciones" />}' : '{<Button variant="stroke">Opciones</Button>}';
    return block("Menu", { trigger, side: v.side, align: v.align }, { side: "bottom", align: "start" }, [
      ...(v.group ? [block("MenuGroup", { label: "Materia" }, {}, items)] : items),
      ...(v.destructive ? ["<MenuSeparator />", jsx("MenuItem", { icon: v.icons ? "{<Close />}" : undefined, destructive: true, onClick: "{remove}" }, {}, "Dar de baja")] : []),
    ]);
  },
});
