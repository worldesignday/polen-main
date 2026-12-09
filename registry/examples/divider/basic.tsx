import { Divider } from "@/registry/ds/divider";

export default function DividerBasic() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5 text-sm text-fg-muted">
      <p>Ingresá con tu correo institucional.</p>
      <Divider>o</Divider>
      <p>Continuá con tu cuenta de Google.</p>
      <Divider variant="subtle" />
      <div className="flex h-5 items-center gap-3">
        <span>Inicio</span>
        <Divider orientation="vertical" />
        <span>Carreras</span>
        <Divider orientation="vertical" />
        <span>Contacto</span>
      </div>
    </div>
  );
}
