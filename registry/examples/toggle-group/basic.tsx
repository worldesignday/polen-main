import { ToggleGroup, ToggleItem } from "@/registry/ds/toggle-group";

export default function ToggleGroupBasic() {
  return (
    <div className="flex flex-col items-center gap-6">
      <ToggleGroup aria-label="Período" defaultValue={["semana"]}>
        <ToggleItem value="dia">Día</ToggleItem>
        <ToggleItem value="semana">Semana</ToggleItem>
        <ToggleItem value="mes">Mes</ToggleItem>
      </ToggleGroup>
      <ToggleGroup aria-label="Vista" size="sm" radius="full" defaultValue={["lista"]}>
        <ToggleItem value="lista">Lista</ToggleItem>
        <ToggleItem value="grilla">Grilla</ToggleItem>
        <ToggleItem value="mapa" disabled>Mapa</ToggleItem>
      </ToggleGroup>
    </div>
  );
}
