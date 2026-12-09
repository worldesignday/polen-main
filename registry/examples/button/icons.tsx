import { Button } from "@/registry/ds/button";
import { ArrowUpRight, Plus, Search } from "@/registry/ds/icons";

export default function ButtonIcons() {
  return (
    <div className="flex flex-col gap-4">
      {/* inside — el glifo directo, color del label */}
      <div className="flex flex-wrap items-center gap-4">
        <Button iconLeft={<Plus />}>Nueva materia</Button>
        <Button variant="stroke" iconRight={<ArrowUpRight />}>
          Ver programa
        </Button>
      </div>
      {/* pill — círculo de fondo alrededor del glifo */}
      <div className="flex flex-wrap items-center gap-4">
        <Button iconMode="pill" iconRight={<ArrowUpRight />}>
          Inscribirme
        </Button>
        <Button variant="tonal" iconMode="pill" iconLeft={<ArrowUpRight />}>
          Conocer el campus
        </Button>
      </div>
      {/* outside — círculo flotante fuera del cuerpo */}
      <div className="flex flex-wrap items-center gap-4">
        <Button iconMode="outside" iconRight={<ArrowUpRight />}>
          Empezar ahora
        </Button>
        <Button variant="stroke" iconMode="outside" iconLeft={<ArrowUpRight />}>
          Ver carreras
        </Button>
      </div>
      {/* icon only — requiere aria-label */}
      <div className="flex flex-wrap items-center gap-4">
        <Button iconOnly={<Search />} aria-label="Buscar" />
        <Button variant="stroke" iconOnly={<Plus />} aria-label="Agregar" />
        <Button variant="text" iconOnly={<ArrowUpRight />} aria-label="Abrir" />
      </div>
    </div>
  );
}
