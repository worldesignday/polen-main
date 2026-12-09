import { Spinner } from "@/registry/ds/spinner";

export default function SpinnerBasic() {
  return (
    <div className="flex items-center gap-6">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" />
      <span className="flex items-center gap-2 text-sm text-fg-muted">
        <Spinner size="sm" className="text-icon-muted" label="Guardando" /> Guardando…
      </span>
    </div>
  );
}
