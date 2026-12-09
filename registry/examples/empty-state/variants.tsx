import { Button } from "@/registry/ds/button";
import { EmptyState } from "@/registry/ds/empty-state";
import { AlertCircle, BookOpen, Plus, Search } from "@/registry/ds/icons";

/** Tres situaciones distintas, tres textos distintos: primer uso (invita), sin resultados (sugiere) y error (explica y reintenta) */
export default function EmptyStateVariants() {
  return (
    <div className="grid w-full gap-4 lg:grid-cols-3">
      <div className="rounded-2xl border border-border bg-bg">
        <EmptyState size="sm" icon={<BookOpen />} title="Todavía no tenés materias" description="Cuando te inscribas, acá vas a ver horarios, notas y avisos." actions={<Button size="sm" iconLeft={<Plus />}>Inscribirme</Button>} />
      </div>
      <div className="rounded-2xl border border-border bg-bg">
        <EmptyState size="sm" icon={<Search />} title="Sin resultados para «quimica»" description="Revisá la ortografía o probá con menos palabras." actions={<Button size="sm" variant="stroke">Quitar filtros</Button>} />
      </div>
      <div className="rounded-2xl border border-border bg-bg">
        <EmptyState size="sm" icon={<AlertCircle />} title="No pudimos cargar tus materias" description="Puede ser la conexión. Tus datos no se perdieron." actions={<Button size="sm" variant="stroke">Reintentar</Button>} />
      </div>
    </div>
  );
}
