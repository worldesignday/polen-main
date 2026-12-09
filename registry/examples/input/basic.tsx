import { Input } from "@/registry/ds/input";

export default function InputBasic() {
  return (
    <div className="w-80">
      <Input label="Correo institucional" type="email" placeholder="nombre@universidad.edu" hint="Te enviamos ahí la confirmación." />
    </div>
  );
}
